import { HOME_CARDS, HOME_SECTIONS } from "@/lib/home-folders";
import { HomeScroller } from "@/components/home-scroller";

export default function Home() {
  // The intro ends on the product design work, so the scroll carries on from the second section.
  return <HomeScroller cards={HOME_CARDS} sections={HOME_SECTIONS.slice(1)} />;
}
