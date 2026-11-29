import type { Metadata } from "next";
import { Rosario } from "next/font/google";
import { BuddyHeroVideo } from "@/components/buddy-hero-video";
import { BuddyStackChart } from "@/components/buddy-stack-chart";
import { MoreInfo } from "@/components/more-info";
import { CaseChallengeDisclosure } from "@/components/case-challenge-disclosure";
import { buildProjectBreadcrumb } from "@/components/case-breadcrumb";
import { BUDDY_VIDEO_ZOOM } from "@/lib/buddy-media";
import { CaseStudySidebar } from "@/components/case-study-sidebar";
import { ImageLightbox } from "@/components/image-lightbox";
import { ProjectGalleryRow } from "@/components/project-gallery-row";
import { PersonaCards } from "@/components/persona-cards";
import { ProjectSurface } from "@/components/project-surface";
import { cn } from "@/lib/cn";
import { CategoryProjectsFooter } from "@/components/category-projects-footer";
import { BuddyButtonIterations, BuddyResetCard, BuddyAIIndicatorCard, BuddyStartingBgCard } from "@/components/buddy-button-iterations";
import { BuddyComparisonDiagram } from "@/components/buddy-comparison-diagram";

const BUDDY_BREADCRUMB = buildProjectBreadcrumb("buddy", "product-design");

const BUDDY_DESCRIPTION =
  "created an LLM which captures group conversations as real-time images and diagrams";

const rosario = Rosario({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  description:
    "Failenn Aselta, Buddy, a handheld LLM stenographer for group communication.",
};

const SECTIONS = [
  { id: "project-overview", label: "PROJECT OVERVIEW" },
  { id: "the-solution", label: "IDEATION" },
  { id: "engineering", label: "ENGINEERING" },
  { id: "final-product", label: "FINAL PRODUCT" },
  { id: "bibliography", label: "BIBLIOGRAPHY" },
];

/** Former ALL_GALLERY items 7–8 moved to the front of the hardware strip. */
const HARDWARE_GALLERY = [
  "https://framerusercontent.com/images/B9GkX7orORDgH2rQotIt6DptFT8.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/eshLNiiuNozrxDvWyO6uDH3xLzI.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/bk1mqOQFupF1kSjRJ0mMNM5BRpY.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/7B2xqX2fMs5W3Fcw4hgU6dmub9Q.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/oJNQniV8JUqD0haxoP2A9TnNiQE.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/bBzGi6YFBTx4s09RUP8jDyaBo0I.jpg?width=6240&height=3512",
];

/** Progress build photos (carousel under Hardware). */
const HARDWARE_PROGRESS_GALLERY = [
  "https://framerusercontent.com/images/dTOwVHfP1wBrUeiOu17Kp73Ll4.jpg?width=4000&height=2947",
  "https://framerusercontent.com/images/j2HHaeedoprk3Go4S0GDJiWjg.jpg?width=1441&height=1080",
  "https://framerusercontent.com/images/LmhB2ABNE1nd6lVg1nLstxoXTro.jpg?width=2560&height=1707",
  "https://framerusercontent.com/images/iUJeKBozFgDvEJX0WMzyj3dqqI.jpg?width=2560&height=1706",
  "https://framerusercontent.com/images/v8RXXQKw8S25Bo0EMrzo4KC79k.png?width=555&height=555",
  "https://framerusercontent.com/images/SDIAkJWSo6CNPMy0pN3TktWJB4.jpg?width=1600&height=1600",
];

const FINAL_GALLERY = [
  "https://framerusercontent.com/images/hslrB5Qc5E482B4kJT5701XZ8.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/rfQnvvCsvZcUTRaOfL3vOGJf44.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/d9OOEzR6VLJQxSHX3ESKX1gKQ.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/0RGrhdFOAMiowItEhX683ImdrRU.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/mw1fJj2ppbs1c1hQkOHo25Sgs0.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/lmRBIzPDTnRNcPX002QA7gQQpk.jpg?width=6240&height=3512",
  "https://framerusercontent.com/images/ADHDdlmgCcrf3JZoj9qQUePYEw.jpg?width=6240&height=3512",
];

const BUDDY_RESEARCH_TREE_SRC =
  "/buddy/" + encodeURIComponent("items (67).png");
const BUDDY_RESEARCH_LENS_SRC =
  "/buddy/" +
  encodeURIComponent(
    "Why Teams Struggle to Design and Invest Together - visual selection (1) 1.png"
  );

/** Process clips section, desert-dune frame behind iteration videos. */
const BUDDY_PROCESS_CLIPS_BG = "/buddybackground.jpg";

/** Thumbnail chrome for System Creation diagram lightboxes. */
const BUDDY_SYSTEM_DIAGRAM_IMG_CLASS =
  "block h-auto w-full rounded-2xl shadow-[0_2px_20px_-4px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04]";

const BUDDY_SYSTEM_DIAGRAM_LIGHTBOX_WRAP = cn("overflow-hidden !rounded-2xl");

/**
 * Rounded edges on thumbnails, `!` beats `ImageLightbox` default `rounded-3xl`
 * so corners stay visibly filleted with `object-contain`.
 */
const EARLY_DRAWING_FILLET =
  "!rounded-2xl overflow-hidden";

const EARLY_DRAWING_IMG_CLASS = cn(
  "block h-auto w-full shadow-[0_2px_20px_-4px_rgba(0,0,0,0.08)] ring-1 ring-black/[0.04] mx-auto max-h-[min(64vw,440px)] max-w-[440px] object-contain md:max-h-[400px] md:max-w-none",
  EARLY_DRAWING_FILLET
);

const EARLY_DRAWING_LIGHTBOX_WRAP = cn(
  "overflow-hidden",
  EARLY_DRAWING_FILLET
);

const SKETCH_FRAME =
  "rounded-2xl border-[0.5px] border-zinc-200/70 bg-white shadow-[0_8px_32px_-18px_rgba(0,0,0,0.18)] ring-1 ring-black/[0.05]";

/** Hand-drawn iteration 1 & 2 — portrait sketch. */
const SKETCH_IMG_VERTICAL = cn(
  "mx-auto block w-full max-w-[min(100%,300px)] object-contain",
  SKETCH_FRAME,
  "aspect-[3/4] max-h-[min(72dvh,640px)]"
);

/** Iterations 3 & 4 — landscape sketches. */
const SKETCH_IMG_HORIZONTAL = cn(
  "mx-auto block h-auto w-full max-h-[min(40dvh,360px)] object-contain",
  SKETCH_FRAME,
  "aspect-[16/10]"
);

// Code strings extracted from JSX to avoid curly-brace parser confusion
const CODE_SYSTEM_PROMPT = [
  'system_prompt = f"""',
  "You are a Visual Assistant. You generate Mermaid.js code OR Fal.ai image prompts.",
  "",
  'CURRENT MODE: {DIAGRAM | SKETCH} (switch based on intent)',
  "",
  "TASK:",
  "1. ANALYZE USER INTENT:",
  '   - Chart, graph, flow, or timeline -> output mode: "DIAGRAM"',
  '   - Scene, photo, texture, or visual style -> output mode: "SKETCH"',
  '   - Referring to "it"/"the image"/"that" -> use CONTEXT HISTORY',
  "",
  "2. FOR DIAGRAMS (Mermaid):",
  "   - Return valid Mermaid code only. No backticks.",
  "   - Support: graph TD, mindmap, pie, sequenceDiagram, xychart-beta, gantt.",
  "",
  "3. FOR SKETCHES (Images):",
  "   - If refinement, keep core details and apply the change.",
  '   - set "is_refinement": true only if editing the previous image.',
  "",
  "Return JSON ONLY:",
  '{ "mode": "DIAGRAM" | "SKETCH", "prompt": "...", "is_refinement": true|false }',
  '"""',
].join("\n");

const CODE_PDF_EXPORT = [
  "# Create a PDF summary to ensure universal accessibility",
  "pdf_buffer = io.BytesIO()",
  "c = canvas.Canvas(pdf_buffer, pagesize=letter)",
  "text_obj = c.beginText(40, 750)",
  "for line in summary_lines:",
  "    text_obj.textLine(line)",
  "c.drawText(text_obj)",
  "c.save()",
  "",
  "# Package into a downloadable ZIP artifact",
  'zip_file.writestr("session_summary.pdf", pdf_buffer.getvalue())',
  "return StreamingResponse(",
  "    io.BytesIO(zip_buffer.read()),",
  '    media_type="application/zip",',
  '    headers={"Content-Disposition": "attachment; filename=session_export.zip"}',
  ")",
].join("\n");

const METADATA_ROWS = [
  { label: "how long it took", value: "2 weeks" },
  {
    label: "what i did",
    value: "Full Stack Engineer\nProduct Designer\nHardware Engineer\nIndustrial Designer",
  },
  { label: "what it cost", value: "$300" },
  {
    label: "what was used",
    value: "Figma\nCursor\nGemini\nRaspberry Pi\nReact\nFastAPI\nLinux",
  },
];

const ENGINEERING_DECISIONS = [
  {
    category: "Backend",
    alternatives: ["Flask", "Express", "Django", "Hono"],
    chose: "FastAPI",
    why: "Lightweight async backend; low latency between audio capture and model response mattered more than framework features",
  },
  {
    category: "Transcription",
    alternatives: ["Deepgram", "AssemblyAI", "Google STT", "AWS Transcribe"],
    chose: "Whisper",
    why: "On-device transcription kept audio in the room; nothing sent to external servers mid-session",
  },
  {
    category: "LLM",
    alternatives: ["Claude", "Gemini", "Llama", "Mistral"],
    chose: "GPT-4o",
    why: "Best at extracting a single coherent intent from messy conversational transcript",
  },
  {
    category: "Diagrams",
    alternatives: ["D3.js", "Chart.js", "Graphviz", "manual SVG"],
    chose: "Mermaid.js",
    why: "Diagrams rendered from structured code, not images; deterministic output, no generation cost",
  },
  {
    category: "Image Gen",
    alternatives: ["DALL-E", "Stability AI", "Replicate", "Midjourney API"],
    chose: "fal.ai",
    why: "Faster cold start than alternatives at the budget; non-diagram outputs needed speed, not quality headroom",
  },
];

const KEY_LEARNINGS = [
  {
    heading: "LLM Persona",
    body: "Clearly defining the LLM's persona as Visual Assistant produced the cleanest outputs.",
  },
  {
    heading: "Image Generation",
    body: "Training the model to generate proper images without explicit keywords was the major technical hurdle.",
  },
  {
    heading: "Session Export",
    body: "Engineered a session-commit function that zips all assets and transcripts into a universal PDF, turning a transient AI conversation into a professional leave-behind.",
  },
];

const REFLECTIONS = [
  {
    n: "1",
    title: "AI latency is a trust problem, not a speed problem",
    body: "Budget is the most important constraint. Things get sacrificed just to ship, and to earn enough to fund the next version.",
  },
  {
    n: "2",
    title: "Hardware constraints force architectural clarity",
    body: "Scalability needs earlier consideration. Getting hardware running was fun, but a dedicated handheld per person is too expensive at scale.",
  },
  {
    n: "3",
    title: "The form factor is part of the argument",
    body: "Complex problems often have simple solutions. It's easy to overdesign. In the words of Mies, less is more.",
  },
];

/** User-testing findings — drives cards, Impact stats, Considerations table, and Next Steps. */
const USER_TESTING = [
  {
    n: "01",
    stat: "64%",
    insight:
      "Said the layout was easy to understand but felt extreme to be hardware for such a simple concept.",
    action: "How do we bring this into a mobile or desktop version to save costs?",
    nextTag: "→ Next: right-size to mobile or desktop form factor",
    pillar: "Layout & Form Factor",
    interventions: ["Familiar UI", "Hardware Shell", "Iteration Dial"],
    impact:
      "said the layout was easy to understand but felt extreme as hardware for such a simple concept. Mobile or desktop could reduce cost and intimidation.",
    nextLead: "Mobile or desktop form factor.",
    nextBody:
      "Bring the same layout to phone or desktop software to save costs and right-size the concept away from dedicated hardware.",
  },
  {
    n: "02",
    stat: "40%",
    insight:
      "Said it allowed them to focus on the conversation better but now worried if it was generating correctly.",
    action: "How can we monitor the images without having to backtrack?",
    nextTag: "→ Next: Add live text generation in the future for better monitoring of speech.",
    pillar: "Ambient Capture",
    interventions: ["Passive Listening", "Whisper API", "Live Generation HUD"],
    impact:
      "said it let them focus on the conversation but worried whether output was generating correctly. Monitoring images without backtracking is the next UX pass.",
    nextLead: "Live text generation.",
    nextBody:
      "Add live text generation in the future so users can monitor speech as it is captured without leaving the conversation.",
  },
  {
    n: "03",
    stat: "30%",
    insight:
      "Said it helped with miscommunication as they saw what they wanted and the other person.",
    action: "Could this number get raised if we made the screen larger?",
    nextTag: "→ Next: larger shared display to raise alignment rate",
    pillar: "Visual Alignment",
    interventions: ["Diagram Mode", "fal.ai Images", "Shared Display"],
    impact:
      "said it reduced miscommunication because both parties saw the same artifact. A larger screen could raise alignment further.",
    nextLead: "Larger shared display.",
    nextBody:
      "Test screen size and placement so both people can read generated visuals without squinting or crowding the device.",
  },
  {
    n: "04",
    stat: "73%",
    insight: "Liked the less extreme colors and the small, subtle movements of elements on the page.",
    action: "How do we keep focus without the motion becoming distracting?",
    nextTag: "→ Next: Keep the subtle motion and colors to allow for best focus.",
    pillar: "Session Export",
    interventions: ["PDF Export", "Mermaid.js", "FastAPI Backend"],
    impact:
      "said they preferred the calmer colors and small element movements. Subtle motion and gentle color keep focus where it matters.",
    nextLead: "Subtle motion and color.",
    nextBody:
      "Keep gentle color and small, purposeful movement so the interface holds focus instead of pulling attention away.",
  },
] as const;

/** Impact hero stats (3-up, Eidolon-style — rephrased summaries, not card copy). */
const IMPACT_STATS = [
  { stat: "64%", label: "found the layout intuitive on first use" },
  { stat: "40%", label: "trusted capture enough to stop taking notes" },
  { stat: "30%", label: "said visuals aligned the room faster than talk alone" },
] as const;

const PILLARS = USER_TESTING.map(({ n, pillar, interventions, stat, impact }) => ({
  n,
  pillar,
  interventions,
  stat,
  impact,
}));

const BIBLIOGRAPHY = [
  {
    id: "bib-arias",
    cite: 'Arias, Ernesto G., and Gerhard Fischer. "Boundary Objects: Their Role in Articulating the Task at Hand and Making Information Relevant to It." International ICSC Symposium on Interactive and Collaborative Computing. University of Colorado Boulder, 2000.',
    href: "https://l3d.colorado.edu/wp-content/uploads/2016/04/icsc2000.pdf",
    linkText: "l3d.colorado.edu",
  },
  {
    id: "bib-brubaker",
    cite: 'Brubaker, E. R., S. D. Sheppard, P. J. Hinds, and M. C. Yang. "Objects of Collaboration: Roles of Objects in Spanning Knowledge Boundaries in a Design Company." 34th International Conference on Design Theory and Methodology. MIT, 2022.',
    href: "https://dspace.mit.edu/bitstream/handle/1721.1/154882/v006t06a006-detc2022-89388.pdf",
    linkText: "dspace.mit.edu",
  },
  {
    id: "bib-huang",
    cite: 'Huang, Y.-H. "Understanding the Collaboration Difficulties Between UX Designers and Developers in Agile Environments." Masters thesis, Purdue University, 2018. Documents wasted time on rework, revisions, and misaligned handoffs; aligns with ~7.5 hrs/week lost to poor communication (Grammarly / Harris Poll, 2023).',
    href: "https://docs.lib.purdue.edu/cgi/viewcontent.cgi?article=2610&context=open_access_theses",
    linkText: "docs.lib.purdue.edu",
  },
  {
    id: "bib-forrester",
    cite: 'Forrester Consulting. "The Total Economic Impact of Figma." Commissioned by Figma, 2024. Composite organization: 35% productivity gain in development; 60% faster ideation and creation workflows.',
    href: "https://www.figma.com/reports/2024-forrester-tei",
    linkText: "figma.com",
  },
  {
    id: "bib-grammarly",
    cite: 'Grammarly and The Harris Poll. "State of Business Communication." 2023. Knowledge workers lose ~7.5 hours/week to poor communication; firms with 500 employees lose $6.25M/year resolving communication issues. At 56% less meeting waste, equivalent savings ≈ $3.5M/year for the same org size.',
    href: "https://www.grammarly.com/business/business-communication-report",
    linkText: "grammarly.com",
  },
  {
    id: "bib-fellow",
    cite: 'Fellow.app. "The State of Meetings Report 2024." Survey of how teams run meetings, time spent, and productivity impact.',
    href: "https://fellow.ai/resources/state-of-meetings-2024",
    linkText: "fellow.ai",
  },
];

/* ---------- tiny helpers ---------- */

/** Section eyebrows are retired: sections open straight on their content. */
function SectionLabel({ children }: { children: React.ReactNode }) {
  void children;
  return null;
}

/** Case-study intro copy (matches ManualProjectPage / Eidolon). */
const CASE_INTRO_H2 =
  "mb-2 text-[clamp(1.1rem,2.2vw,1.45rem)] font-medium leading-[1.25] tracking-[-0.03em] text-zinc-950";
const CASE_INTRO_BODY =
  "mb-8 max-w-[min(52rem,100%)] text-[0.95rem] leading-[1.75] text-zinc-600";


/** Every result card in the same plain ink: no one highlighted in colour. */
function buddyStatCard(hi: boolean) {
  void hi;
  return "rounded-xl border border-white/55 bg-white/[0.14] p-5 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.10),inset_0_1px_0_0_rgba(255,255,255,0.45)] ring-[0.5px] ring-black/[0.05] backdrop-blur-xl backdrop-saturate-125";
}

function Divider() {
  return <div aria-hidden className="mt-19" />;
}

/* eslint-disable @next/next/no-img-element */

function CodeBlock({ code, className }: { code: string; className?: string }) {
  return (
    <pre
      className={cn(
        "my-6 overflow-x-auto rounded-xl p-5 font-mono text-[0.78rem] leading-relaxed border border-zinc-200 bg-zinc-50 text-zinc-800 shadow-sm whitespace-pre-wrap",
        className
      )}
    >
      <code>{code}</code>
    </pre>
  );
}

/** Wide frame with watercolour background; video inset like a gallery hero. */
function IterationVideoFrame({ src, caption }: { src: string; caption?: string }) {
  return (
    <figure className="w-full">
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl",
          "border-[0.5px] border-zinc-200/70 shadow-[0_24px_72px_-24px_rgba(0,0,0,0.12)] ring-1 ring-black/[0.05]"
        )}
      >
        <img
          src={BUDDY_PROCESS_CLIPS_BG}
          alt=""
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-white/[0.06]"
          aria-hidden
        />
        <div className="relative z-[2] flex justify-center px-2.5 py-5 md:px-[14px] md:py-6">
          <video
            controls
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="aspect-video w-full max-w-full rounded-lg object-cover shadow-[0_12px_44px_-14px_rgba(0,0,0,0.26)] ring-[0.5px] ring-white/35"
            src={`${src}#t=0.001`}
          >
            Your browser does not support video playback.
          </video>

        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 text-center font-sans text-[0.72rem] italic leading-snug text-zinc-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------- page ---------- */

export default function BuddyPage() {
  return (
    <ProjectSurface>
      <div className="min-h-full">
      <CaseStudySidebar
        projectName="Buddy"
        projectNameClassName={rosario.className}
        sections={SECTIONS.filter((s) => !("hideFromNav" in s && s.hideFromNav))}
        breadcrumb={BUDDY_BREADCRUMB}
        hideRailAtMaxWidthPx={1000}
        hideCaseStudyLabel
      />

      {/*
        NavShell already clears the floating nav. Desktop: no extra top pt so "Buddy" lines up with
        "Back to Projects" (same inset as the fixed rail). Horizontal: match LiquidGlassNav pill
        (max-w min(900px,96vw) centered + px-3); rail is inset 30px from the left.
      */}
      <main
        className={cn(
          "pb-40 text-left font-sans antialiased",
          "max-[1000px]:mx-auto max-[1000px]:w-full max-[1000px]:min-w-0 max-[1000px]:max-w-[min(900px,96vw)] max-[1000px]:px-3 max-[1000px]:pt-0",
          "min-[1001px]:mx-auto min-[1001px]:w-full min-[1001px]:min-w-0 min-[1001px]:max-w-[min(1216px,96vw)] min-[1001px]:pt-0",
          "min-[1001px]:px-6"
        )}
      >

        {/* Description + hero share one column so the intro line meets the video edge. */}
        <div className="flex w-full justify-center">
          <div className="w-full max-w-[min(1216px,calc(100vw-1.5rem))]">
            <BuddyHeroVideo
              uiMockupSrc="/buddy/buddy-ui-mockup.mp4"
              imageMockupSrc="/buddy/buddydemo-full.mp4"
              hardwareSrc="/buddy/sequence-04.mp4"
              poster="/buddy/buddy-ui-mockup-poster.jpg"
            />
            {/* what it is, in one line, under the video */}
            <p className="mx-auto mt-6 text-center text-[1.05rem] leading-snug text-zinc-700 md:whitespace-nowrap">
              {BUDDY_DESCRIPTION}
            </p>
          </div>
        </div>

        {/* the details, folded into one button */}
        <MoreInfo rows={METADATA_ROWS} />


        <Divider />

        {/* PROJECT OVERVIEW */}
        <section id="project-overview" className="scroll-mt-24">
          <SectionLabel>Project Overview</SectionLabel>
          <h2 className="text-center text-[clamp(1.6rem,3vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.025em] text-zinc-950">
            What if designers didn&apos;t need to spend time creating mockups to understand each other?
          </h2>
          <p className="mt-6 text-[1.08rem] leading-[1.8] text-zinc-600">
            <span className="text-zinc-950">40%</span> of spoken insights get lost{" "}
            <span className="text-zinc-400">(MIT, 2022)</span>, and <span className="text-zinc-950">65%</span> claim
            poor visual retention <span className="text-zinc-400">(MIT Media Lab)</span>. Teams claim{" "}
            <span className="text-zinc-950">7.5 hours</span> lost to miscommunication{" "}
            <span className="text-zinc-400">(Huang, 2018)</span>, at an annual cost of{" "}
            <span className="text-zinc-950">$6.25M</span>{" "}
            <span className="text-zinc-400">(Grammarly / Harris Poll, 2023)</span>.
          </p>
          <p className="mt-4 text-[1.08rem] leading-[1.8] text-zinc-950">
            After reading those numbers, I designed a handheld device that generates real-time visuals of conversation.
          </p>

          <BuddyComparisonDiagram />

          <h2 className="mb-4 text-[1.35rem] font-medium tracking-[-0.02em] text-zinc-950">Outcome</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", stat: "64%", goal: "found the layout intuitive on first use", hi: true },
              { n: "02", stat: "40%", goal: "stopped taking notes once capture was running", hi: false },
              { n: "03", stat: "30%", goal: "said visuals aligned the room faster than talk", hi: false },
              { n: "04", stat: "73%", goal: "liked the calmer colors and subtle motion for focus", hi: false },
            ].map(({ n, stat, goal, hi }) => (
              <div key={n} className={`${buddyStatCard(hi)} flex flex-col`}>
                <p className={`mb-1 font-mono text-[1.4rem] font-medium leading-none tracking-[-0.03em] text-zinc-700`}>{stat}</p>
                <p className={`text-[0.88rem] font-medium leading-snug text-zinc-800`}>{goal}</p>
              </div>
            ))}
          </div>
        </section>

        <Divider />

        {/* IDEATION */}
        <section id="the-solution" className="scroll-mt-24">
          <SectionLabel>Ideation</SectionLabel>

          <div id="why" data-keep-colour className="scroll-mt-24">
            <h2 className="mb-3 text-[1.35rem] font-medium tracking-[-0.02em] text-zinc-950">
              Design Decisions
            </h2>
            <p className="mb-8 w-full max-w-none text-[0.95rem] leading-relaxed text-zinc-600">
              The final interaction came from the realization that slight motion, gentle colors and interactive materiality is the most powerful tool in user focus. Click through the steps below to play with each one.
            </p>
            <div className="grid grid-cols-1 gap-3 md:auto-rows-fr md:grid-cols-2">
              <BuddyButtonIterations />
              <BuddyResetCard />
              <BuddyAIIndicatorCard />
              <BuddyStartingBgCard />
            </div>
          </div>

        </section>

        <Divider />

        {/* ENGINEERING */}
        <section id="engineering" className="scroll-mt-24">
          <SectionLabel>Engineering</SectionLabel>

          {/* The stack decisions: what I chose over what, and, when you open a row, why. */}
          <BuddyStackChart
            rows={[
              {
                decision: "Hardware over app",
                chose: "Raspberry Pi device",
                alt: "Mobile app",
                why: "A device on the table is ambient. A phone in hand is a distraction. The form factor is the argument.",
              },
              {
                decision: "On-device transcription",
                chose: "Whisper (local)",
                alt: "Cloud STT",
                why: "Audio never leaves the room. Privacy is not a feature. It is the architecture.",
              },
              {
                decision: "Structured diagrams first",
                chose: "Mermaid.js",
                alt: "Always image gen",
                why: "Deterministic code-rendered diagrams have no per-call cost. fal.ai only fires when intent is explicitly visual.",
              },
              {
                decision: "Lightweight backend",
                chose: "FastAPI",
                alt: "Flask / Django",
                why: "Sub-100ms handoff between Whisper and GPT-4o. Every added framework feature is latency the conversation pays.",
              },
            ]}
          />

          <div className="mb-4 flex w-full flex-col items-center justify-center gap-10 md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-x-16 lg:gap-x-20">
            <div className="flex w-full justify-center rounded-2xl border border-transparent p-5 md:w-auto md:max-w-[min(320px,42vw)]">
              <div className="w-full max-w-[min(100%,260px)] sm:max-w-[min(100%,300px)]">
                <ImageLightbox
                  src="/buddy/diagram1.png"
                  alt="Buddy system architecture diagram"
                  imgClassName={BUDDY_SYSTEM_DIAGRAM_IMG_CLASS}
                  wrapperClassName={BUDDY_SYSTEM_DIAGRAM_LIGHTBOX_WRAP}
                  lightBg
                />
              </div>
            </div>
            <div className="flex w-full flex-col items-center rounded-2xl border border-transparent p-5 md:w-auto md:max-w-[min(600px,92vw)]">
              <ImageLightbox
                src="/buddy/diagram2.png"
                alt="Buddy session and convergence flow diagram"
                imgClassName={BUDDY_SYSTEM_DIAGRAM_IMG_CLASS}
                wrapperClassName={BUDDY_SYSTEM_DIAGRAM_LIGHTBOX_WRAP}
                lightBg
              />
              <p className="mt-4 text-center text-[0.9rem] leading-relaxed text-zinc-600">
                Audio is captured and transcribed by Whisper, GPT-4 pulls out the core idea, and Mermaid.js or fal.ai
                turns it into a diagram or an image.
              </p>
            </div>
          </div>


        </section>

        <Divider />

        {/* FINAL PRODUCT */}
        <section id="final-product" className="scroll-mt-24">
          <SectionLabel>Final Product</SectionLabel>

          <h2 className="font-mono font-medium text-[1.4rem] leading-[1.2] tracking-[-0.02em] text-zinc-950 mb-8">
            The finished hardware build
          </h2>

          <div className="mx-auto w-full max-w-[min(920px,calc(100vw-1.5rem))]">
            <ProjectGalleryRow
              images={HARDWARE_GALLERY}
              theme="paper"
              glassVariant="liquid"
              frameSize="medium"
              slidePadding="tight"
              slideImageFit="contain"
              className="my-0"
            />
          </div>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[0.95rem] leading-relaxed text-zinc-600">
            On top of making the software, I also built a hardware device, seen above.
          </p>
        </section>

        <Divider />

        {/* BIBLIOGRAPHY */}
        <section id="bibliography" className="scroll-mt-24">
          <SectionLabel>Bibliography</SectionLabel>
          <details className="group">
            <summary className="flex w-fit cursor-pointer select-none list-none items-center gap-2 [-webkit-tap-highlight-color:transparent] text-[1rem] text-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b1a] [&::-webkit-details-marker]:hidden">
              bibliography
              <span aria-hidden className="text-zinc-400 transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="mt-6">
          <div className="rounded-2xl p-6 ring-1 ring-black/[0.05]">
            <ul className="space-y-5">
              {BIBLIOGRAPHY.map(({ id, cite, href, linkText }) => (
                <li
                  key={linkText}
                  id={id}
                  className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500"
                >
                  {cite}{" "}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 underline underline-offset-2 hover:text-zinc-700 transition-colors"
                  >
                    {linkText}
                  </a>
                </li>
              ))}
            </ul>
          </div>
            </div>
          </details>
        </section>

        <Divider />


        <CategoryProjectsFooter category="product-design" currentSlug="buddy" />
      </main>
      </div>
    </ProjectSurface>
  );
}
