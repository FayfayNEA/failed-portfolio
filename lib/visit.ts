/**
 * Whether someone has already been on the site recently: then the home intro doesn't play
 * again, it goes straight to the end. Kept for half a day, so a fresh visit still gets it.
 */
const KEY = "site-visited";
const KEEP_MS = 12 * 60 * 60 * 1000;

export function markVisited() {
  try {
    localStorage.setItem(KEY, String(Date.now()));
  } catch {
    /* private mode: the intro just plays */
  }
}

export function visitedRecently() {
  try {
    const at = Number(localStorage.getItem(KEY) || 0);
    return at > 0 && Date.now() - at < KEEP_MS;
  } catch {
    return false;
  }
}
