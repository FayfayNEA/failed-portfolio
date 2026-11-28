import { HOME_CARDS, HOME_SECTIONS } from "@/lib/home-folders";
import { HomeScroller } from "@/components/home-scroller";

export default function Home() {
  return <HomeScroller cards={HOME_CARDS} sections={HOME_SECTIONS} />;
}
