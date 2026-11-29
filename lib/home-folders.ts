import type { GalleryProject } from "@/components/category-gallery";
import type { FolderProject, HomeFolder } from "@/components/screen-print-home";

const PROJECTS: GalleryProject[] = [
  { slug: "buddy",        title: "Buddy",        statusLabel: "Shipped",     pillTheme: "purple", cardVariant: "portrait",  typeTags: "AI Hardware · IoT · B2B",                   description: "Created an LLM that captures group conversations as real-time images and diagrams.",      year: "2026", coverColor: "#f0f0f0", coverImageFit: "cover", coverImage: "/buddybackground.jpg", canvasCardW: 540, canvasImageH: 314, coverVideo: "/buddy/buddy-ui-mockup.mp4", coverVideoFit: "cover", coverVideoStartTime: 0, coverVideoStatic: true, hoverVideo: "/buddy/buddy-ui-mockup.mp4", href: "/buddy",        tags: ["64% intuitive on first use", "40% stopped taking notes", "2026"], tagsInline: true },
  { slug: "tetonic",      title: "Tetonic",      statusLabel: "Case Study",  pillTheme: "parchment", cardVariant: "landscape", typeTags: "Insurance · Logistics · B2B", description: "Livestock transit software for underwriting compliance and hauler load economics.", year: "2026", coverColor: "#fffcf6", coverImage: "/tetonic/tetonic-card-still.jpg", coverImageFit: "cover", canvasImageH: 287, coverVideo: "/tetonic/tetonic-card.mp4", coverVideoFit: "cover", coverVideoStatic: true, hoverVideo: "/tetonic/tetonic-card.mp4", href: "/tetonic", tags: ["75% want real margins", "HTML · CSS · JS", "2026"], tagsInline: true },
  { slug: "eidolon",      title: "Eidolon",      statusLabel: "Case Study",  pillTheme: "green",  cardVariant: "landscape", typeTags: "AI Tool · Mobile · B2B · B2B2C",            description: "Designed what the web would look like as 98% AI and 2% human.",                                 year: "2026", coverColor: "#ffffff", coverImage: "/eidolon/hero-poster.jpg", coverImageFit: "cover", canvasImageH: 287, coverVideo: "/eidolon/hero-alpha.mp4", coverVideoFit: "cover", coverVideoStatic: true, hoverVideo: "/eidolon/hero-alpha.mp4", href: "/eidolon",      tags: ["80% clearer agent in motion", "58% more control with haptics", "2026"], tagsInline: true },
  { slug: "etrade",       title: "E*Trade",      statusLabel: "Case Study",  pillTheme: "blue",   cardVariant: "landscape", typeTags: "Fintech · Web App · B2C",                   description: "Redesigned a financial trading platform to reduce cognitive load and speed up trades.",    year: "2026", coverColor: "#e8e8e8", coverImageFit: "contain", coverBlendMode: "multiply", coverImage: "/coverimages/etrade-frame.jpg", imageAreaClassName: "h-[260px] sm:h-[295px] lg:h-[330px]", canvasImageH: 314, canvasCardW: 580, hoverVideo: "/etrade/hero.mp4", href: "/etrade",       tags: ["83% found the layout faster", "67% felt mentally lighter", "2026"], tagsInline: true },
  { slug: "teatimer",     title: "TeaTimer",     statusLabel: "Shipped",     pillTheme: "parchment", cardVariant: "landscape", typeTags: "Creative Tool · Web App · Consumer",         description: "A vintage botanical focus-session timer with mood companions and collectible sticker rewards.", year: "2026", coverColor: "#ffffff", coverImage: "/teatimer/tea-timer-poster.jpg", coverImageFit: "cover", canvasImageH: 314, useVideoAsCover: true, hoverVideo: "/teatimer/tea-timer.mp4", href: "/teatimer", tags: ["Vite + React", "Framer Motion", "2026"], tagsInline: true },
  { slug: "orb",          title: "Orb",          statusLabel: "Shipped",     pillTheme: "purple", cardVariant: "landscape", typeTags: "Creative Tool · Web App · Consumer",         description: "An animated translucent blob with swirling internal caustics. A small WebGL playground for organic plasma forms.", year: "2026", coverColor: "#ffffff", coverImage: "/orb/orb-poster.jpg", coverImageFit: "cover", canvasImageH: 287, coverVideo: "/orb/orb-card.mp4", coverVideoFit: "cover", coverVideoStatic: true, hoverVideo: "/orb/orb-card.mp4", href: "/orb",           tags: ["Three.js", "WebGL", "2026"], tagsInline: true },
  { slug: "iris-house",   title: "Iris House",   statusLabel: "Shipped",     pillTheme: "orange", cardVariant: "landscape", typeTags: "Indie Game · Spatial Empathy · Three.js",   description: "Coded a video game for people to further empathize with my dog's experience of the world.", year: "2026", coverColor: "#1a1a1a", coverImage: "/iris-world/iris-poster.jpg", coverImageFit: "contain", mobileCoverImageFit: "contain", canvasImageH: 314, useVideoAsCover: true, hoverVideo: "/iris-world/iris-walkthrough.mp4", href: "/iris-world", tags: ["Live Demo", "Three.js", "2026"], tagsInline: true, archived: true },
  { slug: "fither",       title: "Fither",       statusLabel: "Shipped",     pillTheme: "gray",   cardVariant: "landscape", typeTags: "Creative Tool · Web App · B2C",             description: "An interactive tool for exploring and understanding dithering algorithms with AI.",       year: "2026", coverColor: "#e8e8e8", coverImageFit: "contain", coverObjectPosition: "top", canvasImageH: 314, coverImage: "/coverimages/fither-frame.jpg", hoverVideo: "/demo.mp4", href: "/work/fither",  tags: ["30+ dither algorithms", "Open source", "2026"], tagsInline: true, archived: true },
  { slug: "nightterrors", title: "N1ghtterrors", statusLabel: "Shipped",     pillTheme: "black",  cardVariant: "standard",  typeTags: "Brand · E-commerce · D2C",                  description: "Designed and built a full-stack storefront capturing the brand identity of N1ghtterrors.", year: "2024", coverColor: "#e8e8e8", coverImage: "/coverimages/nightterrors.jpg", coverImageFit: "contain", mobileCoverImageFit: "contain", coverObjectPosition: "top", useVideoAsCover: true, canvasImageH: 314, canvasCardW: 736, hoverVideo: "/nightterrors/n1ghtterrors%20demo.mp4", href: "/nightterrors", tags: ["Full-stack build", "50% inventory sold in week one", "2021"], tagsInline: true, archived: true },
  { slug: "jahn",         title: "JAHN",         statusLabel: "Shipped",     pillTheme: "teal",   cardVariant: "standard",  typeTags: "Architecture · Visualization · B2B",        description: "Designed a portfolio faithful to Helmut Jahn's design language.",                         year: "2023", coverColor: "#e8e8e8", coverImage: "/coverimages/jahn.jpg", coverImageFit: "contain", coverObjectPosition: "top", canvasImageH: 314, useVideoAsCover: true, hoverVideo: "/jahn/jahn.mp4", href: "/jahn",         tags: ["Commissioned build", "Live site", "2023"], tagsInline: true, archived: true },
];

/** Videos that open on a better moment than their first frame, seconds in. */
const START: Record<string, number> = { nightterrors: 2.1, tetonic: 4.5 };

const pick = (...slugs: string[]): FolderProject[] =>
  slugs.map((slug) => {
    const p = PROJECTS.find((x) => x.slug === slug)!;
    return {
      title: p.title,
      href: p.href,
      cover: p.coverImage ?? "",
      video: p.coverVideo ?? (p.useVideoAsCover ? p.hoverVideo : undefined),
      // every card the same: the work fills it edge to edge
      fit: "cover",
      ...(START[slug] ? { start: START[slug] } : {}),
    };
  });

/** Reading order on the board: top-left, top-right, bottom-left, bottom-right. Top three per folder. */
export const HOME_FOLDERS: HomeFolder[] = [
  { label: "creative tools", tone: "black", projects: pick("teatimer", "orb", "fither", "iris-house") },
  { label: "product design", href: "/product-design", tone: "blue", projects: pick("buddy", "tetonic", "eidolon", "etrade") },
  {
    label: "branding",
    href: "/branding",
    tone: "yellow",
    projects: [
      ...pick("nightterrors"),
      { title: "Vagabond Radio", href: "/vagabond", cover: "https://framerusercontent.com/images/rKvch1GkMbOWLcefYnDSdybGUq4.png" },
      { title: "Glitter Lighthouse", href: "/lighthouse", cover: "https://framerusercontent.com/images/CAdSAOIPp6DwaYBc7lHBWEZBNk0.png" },
      { title: "Spiral", href: "/spiral", cover: "https://framerusercontent.com/images/DEKAt5ypvDK9UvA3LPNiXGUeV0.png" },
      { title: "Cool.", href: "/cool", cover: "https://framerusercontent.com/images/qd8g1zZZPiPsVtwm0mF7FUgHib4.png" },
      { title: "BoneMachine", href: "/bonemachine", cover: "/bonemachine/Screenshot 2026-01-28 173317.png" },
    ],
  },
  {
    label: "architecture",
    href: "/architecture",
    tone: "red",
    // the drawings and renders show whole, scaled down to fit, not cropped
    projects: [
      { title: "Venice Pavilion", href: "/venice", bg: "#ffffff", cover: "https://framerusercontent.com/images/HL1ELAt4La6b4g71kQ2glWHA7Yk.png?width=2725&height=2044" },
      { title: "The Other", href: "/the-other", bg: "#ffffff", cover: "https://framerusercontent.com/images/EXJyfxkNEc9CeYLBNbMyBKX2jyo.png" },
      { title: "Tiny Home", href: "/tiny-home", bg: "#ffffff", cover: "https://framerusercontent.com/images/WV7DQ5qHriMXRViKYOfKPf3mU.jpg?width=1536&height=952" },
      { title: "Buddhist Pavilion", href: "/buddhist", bg: "#ffffff", cover: "https://framerusercontent.com/images/g9lxBwTvLeVzbGb9MZYAGzdiJgY.jpg?width=5400&height=3600" },
      { title: "Villain Home", href: "/villain-home", bg: "#ffffff", cover: "https://framerusercontent.com/images/z2Le2qNS73xhaqzUlkqG2jC8.png?width=2570&height=1708" },
      { title: "Mindful Path", href: "/mindful-path", bg: "#ffffff", cover: "https://framerusercontent.com/images/CO5CFV63T9ovG2mqEQIDopHkw.png?width=3368&height=1052" },
    ],
  },
];

/** Home intro cards: four product design projects, then one door into branding. */
export const HOME_CARDS: { product: FolderProject[]; branding: FolderProject } = {
  product: pick("buddy", "tetonic", "eidolon", "etrade"),
  branding: {
    title: "Branding",
    href: "/branding",
    cover: "https://framerusercontent.com/images/rKvch1GkMbOWLcefYnDSdybGUq4.png",
  },
};

/** The home page's folders, after the intro: product design, creative tech, branding, architecture. */
export const HOME_SECTIONS: { label: string; href?: string; projects: FolderProject[] }[] = [
  ["product design", "product design"],
  ["creative tools", "creative tech"],
  ["branding", "branding"],
  ["architecture", "architecture"],
].map(([key, label]) => {
  const f = HOME_FOLDERS.find((x) => x.label === key)!;
  return { label, href: f.href, projects: f.projects };
});

/** Things I've made that don't fit a folder: writing first. (The Morality of Pain waits until I decide how much of the draft goes up.) */
HOME_SECTIONS.push({
  label: "misc",
  projects: [
    { title: "newer poems", href: "/writing/newer-poems", cover: "" },
    { title: "the idea of falling in love", href: "/writing/the-idea-of-falling-in-love", cover: "" },
    { title: "openly dyslexic", href: "/writing/openly-dyslexic", cover: "" },
  ],
});
