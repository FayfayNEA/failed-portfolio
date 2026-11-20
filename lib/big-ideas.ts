/**
 * Every big direction the site has tried, newest first. Shown in the
 * "big ideas" folder on the contact page.
 *
 * To add one: drop a 16:10 screenshot in /public/big-ideas/ and put a new
 * entry at the top of this list.
 */
export type BigIdea = {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  image: string;
  note: string;
};

export const BIG_IDEAS: BigIdea[] = [
  {
    title: "tag in the computer",
    date: "2026-11-04",
    image: "/big-ideas/04-tag-in-computer.jpg",
    note: "The board moved inside the chrome CRT. The tag picked up an outline, drips, overspray and an arrow.",
  },
  {
    title: "graffiti tag",
    date: "2026-11-04",
    image: "/big-ideas/03-graffiti-tag.jpg",
    note: "No poster. The squeegee prints my name as a tag straight across the board. Folders in the corners.",
  },
  {
    title: "poster and folders",
    date: "2026-11-04",
    image: "/big-ideas/02-poster-folders.jpg",
    note: "Three overprinted circles on the poster. Work sorted into folders that fan out their top three.",
  },
  {
    title: "island collage",
    date: "2026-07-28",
    image: "/big-ideas/00-island-collage.jpg",
    note: "The surreal 3D island, with a draggable project gallery underneath.",
  },
];
