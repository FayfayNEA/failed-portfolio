import type { Metadata } from "next";
import { ManualProjectPage } from "@/components/manual-project-page";
import { PersonaCards } from "@/components/persona-cards";
import { ProjectGalleryRow } from "@/components/project-gallery-row";
import { BeforeAfterSlider } from "@/components/before-after-slider";
import { EtradeComparisonDiagram } from "@/components/etrade-comparison-diagram";
import { EtradeIterationCards } from "@/components/etrade-iteration-cards";
import { EtradeAgentDiagram } from "@/components/etrade-agent-diagram";
import { ReasoningFlipCards } from "@/components/reasoning-flip-cards";
import {
  CASE_INTRO_BODY,
  CASE_INTRO_H2,
  CASE_SECTION_H2,
  CASE_SUBLABEL,
  ETRADE,
  etradeStatCard,
} from "@/lib/etrade-case-styles";

const SLUG = "etrade";
const CATEGORY = "product-design";

const TITLE = "E*Trade";
const DESCRIPTION = "redesigned a financial trading platform to reduce cognitive load and speed up trades";
const HERO = "https://framerusercontent.com/images/NvG3dp6QgMIWgEFMHXnQsAmc3lc.png";
/** Local encode: video-only (no audio). */
const HERO_VIDEO = "/etrade/hero.mp4";

export const metadata: Metadata = {
  description: `Failenn Aselta, ${TITLE}. ${DESCRIPTION}`,
};

export default function EtradePage() {
  return (
    <ManualProjectPage
      title={TITLE}
      description={DESCRIPTION}
      descriptionClassName="text-left"
      slug={SLUG}
      category={CATEGORY}
      hero={{ kind: "video", src: HERO_VIDEO }}
      heroFrameVariant="liquid"
      heroSize="wide"
      challengeSummary="One of the largest complaints from E*Trade users is the poor UI of the site. What if we modernized the interface?"
      challengeSubtext="We could redesign E*Trade by reducing spurts of data, rounded edges, using tabular font and research to support the best financial UI."
      meta={{
        timeline: "1 week",
        roles: ["Full Stack Engineer", "Product Designer"],
        team: ["Failenn Aselta"],
        tools: ["Figma", "Photoshop", "Illustrator"],
      }}
      sections={[
        {
          id: "project-overview",
          label: "PROJECT OVERVIEW",
          content: (
            <>
              <h2 className={CASE_SECTION_H2}>
                What if E*Trade users didn&apos;t get overloaded by data on the site and instead the site helped their trades?
              </h2>
              <p className="w-full text-[0.95rem] leading-[1.75] text-zinc-600">
                So I designed E*Trade to a modern standard with clean UI, lower cognitive load and an AI to help with behavioral errors.
              </p>

              <EtradeComparisonDiagram />

              <p className={ETRADE.labelSection}>Why it matters</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    n: "01",
                    stat: "70%",
                    problem: "Struggle With the UI",
                    bibRef: "#research",
                    cite: "User research",
                    hi: true,
                  },
                  {
                    n: "02",
                    stat: "22%",
                    problem: "Panic Sell Under UI Stress",
                    bibRef: "#bib-smu",
                    cite: "SMU · Visual Finance",
                    hi: false,
                  },
                  {
                    n: "03",
                    stat: "26%",
                    problem: "Efficiency Lost to Clutter",
                    bibRef: "#bib-nih",
                    cite: "Tufte / NIH, 2023",
                    hi: false,
                  },
                  {
                    n: "04",
                    stat: "54%",
                    problem: "Better Trades With Stronger UX",
                    bibRef: "#bib-gupta",
                    cite: "Design Index",
                    hi: false,
                  },
                ].map(({ n, stat, problem, bibRef, cite, hi }) => (
                  <div key={n} className={`${etradeStatCard(hi)} flex flex-col`}>
                    <p className={ETRADE.label}>{n}</p>
                    <p className={`${ETRADE.stat} ${ETRADE.statMuted}`}>{stat}</p>
                    <p className={`mb-3 text-[0.88rem] font-medium leading-snug ${ETRADE.problemMuted}`}>{problem}</p>
                    <a href={bibRef} className={`${ETRADE.citeLink} ${ETRADE.citeLinkMuted}`}>
                      {cite}
                    </a>
                  </div>
                ))}
              </div>

              <p className={ETRADE.labelSection}>Impact</p>
              <h2 className="mb-4 mt-10 text-[1.35rem] font-medium tracking-[-0.02em] text-zinc-950">Outcome</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { n: "01", stat: "83%", goal: "said the layout felt faster and less in the way", hi: true },
                  { n: "02", stat: "67%", goal: "found the interface mentally lighter than before", hi: false },
                  { n: "03", stat: "100%", goal: "navigated to their destination unassisted", hi: false },
                  { n: "04", stat: "25%", goal: "disabled the AI. Trust is the next design problem", hi: false },
                ].map(({ n, stat, goal, hi }) => (
                  <div key={n} className={`${etradeStatCard(hi)} flex flex-col`}>
                    <p className={ETRADE.label}>{n}</p>
                    <p className={`${ETRADE.stat} ${ETRADE.statMuted}`}>{stat}</p>
                    <p className={`text-[0.88rem] font-medium leading-snug ${ETRADE.problemMuted}`}>{goal}</p>
                  </div>
                ))}
              </div>


            </>
          ),
        },
        {
          id: "how-might-we",
          label: "HOW MIGHT WE",
          navOnly: true,
          content: null,
        },
        {
          id: "case-studies",
          label: "CASE STUDIES",
          content: (
            <>
              <h2 className="mb-3 text-[1.1rem] font-medium tracking-[-0.02em] text-zinc-950">
                Three themes emerged from auditing how the best trading platforms reduce friction.
              </h2>
              <div className="mb-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    word: "Speed",
                    entries: [
                      { name: "TradingView", desc: "One-click switching; buy/sell buried in toolbar informed the sidebar." },
                      { name: "Webull", desc: "Movable widgets proved user layout control lowers cognitive cost." },
                    ],
                  },
                  {
                    word: "Clarity",
                    entries: [
                      { name: "Interactive Brokers", desc: "Data density works when hierarchy prevents the chart from overloading." },
                      { name: "ThinkorSwim", desc: "90%+ contrast buy/sell cuts hesitation; gutted web version showed the cost." },
                    ],
                  },
                  {
                    word: "Guidance",
                    entries: [
                      { name: "ThinkorSwim", desc: "Paper trading confirms behavioral guardrails drive retention as much as speed." },
                      { name: "Interactive Brokers", desc: "Deep research context supports action; intrusive AI showed what not to do." },
                    ],
                  },
                ].map(({ word, entries }) => (
                  <div key={word} className="rounded-2xl border border-zinc-300/60 bg-transparent p-5 shadow-[0_2px_16px_-8px_rgba(0,0,0,0.08)]">
                    <p className="mb-4 font-mono text-[1.35rem] font-medium leading-none tracking-[-0.02em] text-sky-700">{word}</p>
                    <ul className="space-y-3">
                      {entries.map(({ name, desc }) => (
                        <li key={name} className="text-[0.75rem] leading-relaxed text-zinc-700">
                          <span className="font-medium text-zinc-800">{name}:</span> {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <ProjectGalleryRow
                images={[
                  "https://framerusercontent.com/images/jYxEAKwObme3MU6L89XddfQE.png?width=3019&height=2002",
                  "https://framerusercontent.com/images/0kQuZMBpXbiCxoPo9X1zxEfQigU.png?width=3830&height=2013",
                  "https://framerusercontent.com/images/kdiUWdP3rQXBvM4ORpm0fTNrg.png?width=3829&height=2020",
                  "https://framerusercontent.com/images/ZMnPn7sBtw1MvZKJekgpQSOqiQc.png?width=3817&height=2016",
                  "https://framerusercontent.com/images/ZejNitwjc4Ij8RpmBiU1PHAYnQY.png?width=3822&height=2016",
                  "https://framerusercontent.com/images/UinaOsqARdyxCaEaZokF4LpErro.png?width=3813&height=1830",
                  "https://framerusercontent.com/images/ibs59tNPEC2S5KvKknPNO0RuX1o.png?width=1910&height=860",
                  "https://framerusercontent.com/images/eRhaSPn3curKwV41OgygnaMQLC4.png?width=1905&height=863",
                  "https://framerusercontent.com/images/OQ2aynAQT3CbDsFNThwJUbivMU.png?width=1903&height=859",
                  "https://framerusercontent.com/images/kygJN8UmFGCNbPVjHIgpDSoYjy8.png?width=1915&height=864",
                  "https://framerusercontent.com/images/zUnKK4aMyUAeCbDfggjkgLcWwA.png?width=3815&height=2010",
                ]}
                theme="paper"
                glassVariant="liquid"
                frameSize="medium"
                slideImageFit="contain"
                slidePadding="tight"
                className="mx-auto my-8 w-full max-w-[min(920px,calc(100vw-1.5rem))]"
              />
              <p className="text-center font-sans text-[0.72rem] italic leading-snug text-zinc-400">
                Images from TradingView, Webull and Interactive Brokers
              </p>
            </>
          ),
        },
        {
          id: "ideation",
          label: "IDEATION",
          content: (
            <>
              <div className="mb-12 grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  { n: "01", area: "Speed", detail: "Persistent sidebar + 44px targets close the distance between decision and action." },
                  { n: "02", area: "Decisiveness", detail: "High contrast + AI reasoning anchors cut hesitation mid-trade." },
                  { n: "03", area: "Cognitive Clarity", detail: "Humanist type + clinical geometry lower cortisol under pressure." },
                  { n: "04", area: "Emotional Awareness", detail: "Glass-box AI surfaces behavioral patterns before mistakes happen." },
                ].map(({ n, area, detail }) => (
                  <div key={n} className="rounded-2xl border border-zinc-300/60 bg-transparent p-5 shadow-[0_2px_16px_-8px_rgba(0,0,0,0.08)]">
                    <p className="mb-2 text-[0.88rem] font-medium leading-snug text-zinc-800">{area}</p>
                    <p className="text-[0.75rem] leading-relaxed text-zinc-500">{detail}</p>
                  </div>
                ))}
              </div>

              <div data-keep-colour className="mt-19">
                <h2 className="mb-8 text-[1.35rem] font-medium tracking-[-0.02em] text-zinc-950">
                  Design Decisions
                </h2>
                <EtradeIterationCards />
              </div>

            </>
          ),
        },
        {
          id: "the-solution",
          label: "THE SOLUTION",
          content: (
            <>
              <p className={ETRADE.subLabelMb8}>Mockups created with Figma</p>
              <ReasoningFlipCards
                theme="sky"
                imageSize="laptop"
                panels={[
                  {
                    img: "/etrade/et1.png",
                    label: "01",
                    points: [
                      { lead: "F-Theory page logic", detail: "Critical info stays left/top so traders find data fast without hunting." },
                      { lead: "Humanist fonts cut glance time by 10.6%", detail: "Humanist sans reduces read-time per data point, improving reaction speed (MIT)." },
                      { lead: "Rounded edges reduce cortisol by 15%", detail: "Soft geometry lowers stress response versus sharp corners under pressure (NIH)." },
                      { lead: "Customization for individual strategies", detail: "Panels can be rearranged to match each trader’s workflow and reduce friction." },
                      { lead: "Trading is 80% behavioral", detail: "A visible AI coach surfaces patterns to counter impulse-driven mistakes." },
                    ],
                  },
                  {
                    img: "/etrade/et2.png",
                    label: "02",
                    points: [
                      { lead: "Visual hierarchy speeds traders up by 40%", detail: "Clear layering guides attention to what matters first, improving speed (Design Index)." },
                      { lead: "Trading icon always in reach", detail: "Primary action stays persistent so traders don’t search mid-decision." },
                      { lead: "90% contrast on the buy button", detail: "High contrast reduces hesitation and improves precision under time pressure (JNeurosci)." },
                      { lead: "Red reduces panic sales by 30%", detail: "Use red as intentional friction, not constant alarm, to slow impulsive sells (SMU)." },
                      { lead: "Humanist fonts + tabular figures cut errors by 3.1%", detail: "Tabular numerals align data; paired with humanist type, errors drop (MIT)." },
                      { lead: "Icons over text to reduce clutter", detail: "Icons communicate state/action quickly without adding wordy cognitive load." },
                      { lead: "High-stress UI raises revenge trading risk by 22%", detail: "Lower noise and calmer color reduce emotional re-entry trades (NIH)." },
                    ],
                  },
                  {
                    img: "/etrade/et3.png",
                    label: "03",
                    points: [
                      { lead: "Collapsible sidebar enables Gaze Lock, +12% speed", detail: "Collapsing chrome keeps focus on chart + core data, improving speed (eScholarship)." },
                      { lead: "Easily accessible, live-updating information", detail: "Key metrics update in place so traders absorb changes without context switching." },
                      { lead: "Buttons larger than 44×44px eliminate fat-finger errors", detail: "44×44px+ targets make buy/sell/confirm accurate when stress is high." },
                      { lead: "Reduced clutter = 26% more trading efficiency", detail: "Fewer competing elements improves decision speed and quality (eTufts)." },
                      { lead: "6 data elements per view = 20% better decisions", detail: "Limit visible data to avoid working-memory overload and boost accuracy." },
                      { lead: "Color processed faster than shape (SMU)", detail: "Use color as the primary signal for state, risk, and action (SMU)." },
                      { lead: "Visual data mapping improves trading outcomes", detail: "Spatial/visual mapping helps pattern-match faster and act with confidence (Waterloo)." },
                    ],
                  },
                ]}
              />

              <div className="mt-12">
                <p className={ETRADE.subLabelMb2}>Technical implementation note</p>
                <h2 className="mb-6 text-[1.35rem] font-medium tracking-[-0.02em] text-zinc-950">
                  How the AI agent would work in production
                </h2>
                <EtradeAgentDiagram />
              </div>
            </>
          ),
        },
        {
          id: "bibliography",
          label: "BIBLIOGRAPHY",
          content: (
            <>
              <div className="rounded-2xl p-6 ring-1 ring-black/[0.05]">
                <p className={`${ETRADE.subLabelMb3} mb-5`}>Links</p>
                <ul className="space-y-5">
                  <li className="text-[0.8rem] leading-relaxed text-zinc-500">
                    Apple Inc. &ldquo;Human Interface Guidelines: Buttons.&rdquo; Accessed February 18,
                    2026.{" "}
                    <a
                      href="https://developer.apple.com/design/human-interface-guidelines/buttons"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      developer.apple.com
                    </a>
                    .
                  </li>
                  <li id="bib-smu" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Bazley, William J., Henrik Cronqvist, and Milos Vulanovic. &ldquo;Visual Finance:
                    The Macroeconomics of Color.&rdquo; <em>Cox Today</em>, December 9, 2020.{" "}
                    <a
                      href="https://www.smu.edu/cox/coxtoday-magazine/2020-12-09-visual-finance-101"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      smu.edu
                    </a>
                    .
                  </li>
                  <li className="text-[0.8rem] leading-relaxed text-zinc-500">
                    Bortot, Danilo. &ldquo;User Experience in Financial Trading: A Study on the Impact
                    of UI Design on Trader Performance.&rdquo; PhD diss., University of Waterloo.{" "}
                    <a
                      href="https://uwaterloo.ca/advanced-interface-design-lab/research/finance"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      uwaterloo.ca
                    </a>
                    .
                  </li>
                  <li className="text-[0.8rem] leading-relaxed text-zinc-500">
                    D&apos;Acunto, Francesco, Alberto G. Rossi, and Michael Weber. &ldquo;The Visual
                    Finance Revolution.&rdquo; UC Berkeley: eScholarship, 2023.{" "}
                    <a
                      href="https://escholarship.org/uc/item/7sc26039"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      escholarship.org
                    </a>
                    .
                  </li>
                  <li className="text-[0.8rem] leading-relaxed text-zinc-500">
                    Dobres, Jonathan, Bryan Reimer, and Bruce Mehler. &ldquo;Assessing the Impact of
                    Typeface Design in a Text-Rich Automotive User Interface.&rdquo;{" "}
                    <em>Ergonomics</em> 59, no. 12 (2016).{" "}
                    <a
                      href="https://www.researchgate.net/publication/264390035_Assessing_the_impact_of_typeface_design_in_a_text-rich_automotive_user_interface"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      researchgate.net
                    </a>
                    .
                  </li>
                  <li id="bib-gupta" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Gupta, Anshul. &ldquo;The Impact of UI/UX in CRMs and Financial Dashboards.&rdquo;
                    InsightsCRM Blog.{" "}
                    <a
                      href="https://www.insightscrm.com/blogs/impact-of-ui-ux-in-crms"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      insightscrm.com
                    </a>
                    .
                  </li>
                  <li id="bib-nih" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    National Institutes of Health. &ldquo;Visual Search Efficiency and Display
                    Disorder.&rdquo; <em>PubMed Central</em>, 2023.{" "}
                    <a
                      href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10654419/"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      pmc.ncbi.nlm.nih.gov
                    </a>
                    .
                  </li>
                  <li className="text-[0.8rem] leading-relaxed text-zinc-500">
                    Nielsen, Jakob. &ldquo;F-Shaped Pattern for Reading Web Content.&rdquo;{" "}
                    <em>Nielsen Norman Group</em>, 2006.{" "}
                    <a
                      href="https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      nngroup.com
                    </a>
                    .
                  </li>
                  <li className="text-[0.8rem] leading-relaxed text-zinc-500">
                    Prasad, S. &ldquo;Neural Mechanisms of Color and Shape Processing.&rdquo;{" "}
                    <em>The Journal of Neuroscience</em> 33, no. 9 (2013): 4002–4015.{" "}
                    <a
                      href="https://www.jneurosci.org/content/33/9/4002"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      jneurosci.org
                    </a>
                    .
                  </li>
                  <li id="bib-tufte" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Tufte, Edward R. <em>The Visual Display of Quantitative Information.</em>
                    Cheshire, CT: Graphics Press, 2001.{" "}
                    <a
                      href="https://www.edwardtufte.com/books/"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      edwardtufte.com
                    </a>
                    .
                  </li>
                  <li className="text-[0.8rem] leading-relaxed text-zinc-500">
                    Ullah, R. &ldquo;The Effect of Chart Type on Financial Decision Making.&rdquo; DiVA
                    Portal, 2024.{" "}
                    <a
                      href="https://www.diva-portal.org/smash/get/diva2:1967515/FULLTEXT01.pdf"
                      className="transition-colors text-sky-600 underline underline-offset-2 hover:text-sky-800"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      diva-portal.org
                    </a>
                    .
                  </li>
                </ul>
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
