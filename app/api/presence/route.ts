/**
 * Live viewers on the home page.
 *
 * Each open page pings every ~15s with a random id. Ids live in a Redis
 * sorted set scored by last ping; anything quiet for 45s has left.
 *
 * Storage: Upstash Redis REST API, same env vars as the tucan counter:
 *   UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN
 * Without them the route answers { count: null } and the page shows just you.
 */

const KEY = "home-presence";
const STALE_MS = 45_000;
const ID = /^[a-z0-9-]{8,48}$/;

async function pipeline(commands: (string | number)[][]): Promise<unknown[] | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result: unknown }[];
    return json.map((r) => r.result);
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  let body: { id?: unknown; leave?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    // sendBeacon or a bad body: treat as empty
  }
  const id = typeof body.id === "string" && ID.test(body.id) ? body.id : null;
  if (!id) return Response.json({ count: null }, { status: 400 });

  const now = Date.now();
  const res = body.leave
    ? await pipeline([["ZREM", KEY, id], ["ZCARD", KEY]])
    : await pipeline([
        ["ZADD", KEY, now, id],
        ["ZREMRANGEBYSCORE", KEY, 0, now - STALE_MS],
        ["EXPIRE", KEY, 120],
        ["ZCARD", KEY],
      ]);
  const count = res ? Number(res[res.length - 1]) : null;
  return Response.json({ count: Number.isFinite(count) ? count : null }, { headers: { "Cache-Control": "no-store" } });
}
