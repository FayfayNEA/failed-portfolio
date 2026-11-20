import type { Metadata } from "next";
import { ManualProjectPage } from "@/components/manual-project-page";
import { PersonaCards } from "@/components/persona-cards";
import { TetonicComparisonDiagram } from "@/components/tetonic-comparison-diagram";
import { TetonicIterationCards } from "@/components/tetonic-iteration-cards";
import { TetonicLiveDemo } from "@/components/tetonic-live-demo";
import { TetonicUserFlows } from "@/components/tetonic-user-flows";

const TITLE = "Tetonic";
const DESCRIPTION =
  "livestock transit software for underwriting compliance and hauler load economics";
const HERO = "/tetonic/tetonic-hero.mp4";

const CHALLENGE =
  "Livestock moves under a stack of rules most software ignores. What if one product priced the risk and the haul in the same language?";
const CHALLENGE_SUB =
  "Insured and carrier are often different companies. A lapsed hauler COI is a liability gap, not paperwork.";

const METADATA = {
  timeline: "1 day",
  roles: ["Product Designer", "Frontend Engineer"],
  team: ["Failenn Aselta"],
  tools: [
    "HTML · CSS · JS",
  ],
};

export const metadata: Metadata = {
  description: `Failenn Aselta, ${TITLE}. ${DESCRIPTION}`,
};

export default function TetonicPage() {
  return (
    <ManualProjectPage
      title={TITLE}
      description={DESCRIPTION}
      descriptionClassName="mb-8 -ml-px text-left"
      slug="tetonic"
      category="product-design"
      hideCaseStudyLabel
      showGrain
      hero={{
        kind: "video",
        src: HERO,
      }}
      heroFrameVariant="liquid"
      heroSize="wide"
      heroAccentColor="#bd8535"
      challengeSummary={CHALLENGE}
      challengeSubtext={CHALLENGE_SUB}
      challengeVariant="display"
      meta={METADATA}
      metaBelow={
        <a
          href="#final-product"
          className="group flex w-full items-center justify-between gap-4 rounded-2xl bg-[#bd8535]/[0.10] px-6 py-5 ring-1 ring-[#ddd2b8]/80 transition-colors hover:bg-[#bd8535]/[0.16]"
        >
          <div className="flex flex-col items-start gap-1">
            <p className="text-[1.05rem] font-semibold text-[#6b6354]">Demo Tetonic</p>
            <p className="text-[0.72rem] text-[#8b7355]/55">jump to the live suite</p>
          </div>
        </a>
      }
      sections={[
        {
          id: "project-overview",
          label: "PROJECT OVERVIEW",
          content: (
            <>
              <h2 className="mb-4 text-[1.35rem] font-medium tracking-[-0.02em] text-zinc-950">
                What if livestock transit software treated compliance and cash as the same problem?
              </h2>
              <p className="w-full text-[0.95rem] leading-[1.75] text-zinc-600">
                So I designed and coded Tetonic: three linked boards. Potential Shipping prices hauls
                as a range. Current Shipping tracks certificates, compliance, and claims. Bank
                Calculator maps a 30-day cash runway. Shared hauler COI is the spine. The live
                prototype is below.
              </p>

              <TetonicComparisonDiagram />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    n: "01",
                    stat: "25-35",
                    problem: "Baseline NPS, No Modern Tooling",
                    bibRef: "#bib-insurance-ux",
                    cite: "(carriers w/o modern UX, industry avg)",
                    hi: true,
                  },
                  {
                    n: "02",
                    stat: "29%",
                    problem: "Cite Poor UX as a Barrier",
                    bibRef: "#bib-insurance-ux",
                    cite: "(insurance portal users, MeasuringU)",
                    hi: false,
                  },
                  {
                    n: "03",
                    stat: "75%",
                    problem: "Want the Range, Not One Number",
                    bibRef: "#bib-overdrive",
                    cite: "(carriers on posted-rate UI, Overdrive)",
                    hi: false,
                  },
                  {
                    n: "04",
                    stat: "0 of 3",
                    problem: "Boards Show a COI Countdown",
                    bibRef: "#bib-fmcsa-coi",
                    cite: "(portals audited, none shows the clock)",
                    hi: false,
                  },
                ].map(({ n, stat, problem, bibRef, cite, hi }) => (
                  <div
                    key={n}
                    className={
                      hi
                        ? "rounded-2xl bg-[#bd8535]/[0.10] p-5 ring-1 ring-[#ddd2b8]/80"
                        : "rounded-2xl border border-zinc-300/60 bg-white/[0.14] p-5 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.10),inset_0_1px_0_0_rgba(255,255,255,0.45)] ring-1 ring-black/[0.05]"
                    }
                  >
                    <p
                      className={`mb-1 font-mono text-[9px] uppercase tracking-[0.2em] ${
                        hi ? "text-[#8b7355]/70" : "text-zinc-400"
                      }`}
                    >
                      {n}
                    </p>
                    <p
                      className={`mb-1 font-mono text-[1.4rem] font-medium leading-none tracking-[-0.03em] ${
                        hi ? "text-[#8b7355]" : "text-zinc-600"
                      }`}
                    >
                      {stat}
                    </p>
                    <p className="mb-3 text-[0.88rem] font-medium leading-snug text-zinc-950">
                      {problem}
                    </p>
                    <a
                      href={bibRef}
                      className={`font-mono text-[0.65rem] underline underline-offset-2 ${
                        hi ? "text-[#8b7355]/70" : "text-zinc-400"
                      }`}
                    >
                      {cite}
                    </a>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    n: "01",
                    stat: "Validity",
                    goal: "compliance decides claim validity",
                    bibRef: "#bib-nng-status",
                    cite: "(old boards: status is a chip, not a signal)",
                    hi: true,
                  },
                  {
                    n: "02",
                    stat: "Ranges",
                    goal: "best-to-worst net, never a fake number",
                    bibRef: "#bib-nng-dashboards",
                    cite: "(old boards: one posted net, no range)",
                    hi: false,
                  },
                  {
                    n: "03",
                    stat: "Parties",
                    goal: "one COI status blocks both boards",
                    bibRef: "#bib-nng-indicators",
                    cite: "(old portals: COI lives alone, unshared)",
                    hi: false,
                  },
                  {
                    n: "04",
                    stat: "Cash",
                    goal: "settlement lag before cash crunch",
                    bibRef: "#bib-nng-errors",
                    cite: "(old sheets: crunch marked ???, no timeline)",
                    hi: false,
                  },
                ].map(({ n, stat, goal, bibRef, cite, hi }) => (
                  <div
                    key={n}
                    className={
                      hi
                        ? "flex flex-col rounded-xl bg-[#bd8535]/[0.10] p-5 ring-1 ring-[#ddd2b8]/80"
                        : "flex flex-col rounded-xl border border-white/55 bg-white/[0.14] p-5 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.10),inset_0_1px_0_0_rgba(255,255,255,0.45)] ring-[0.5px] ring-black/[0.05] backdrop-blur-xl backdrop-saturate-125"
                    }
                  >
                    <p
                      className={`mb-1 font-mono text-[9px] uppercase tracking-[0.2em] ${
                        hi ? "text-[#8b7355]/70" : "text-zinc-400"
                      }`}
                    >
                      {n}
                    </p>
                    <p
                      className={`mb-1 font-mono text-[1.4rem] font-medium leading-none tracking-[-0.03em] ${
                        hi ? "text-[#8b7355]" : "text-zinc-700"
                      }`}
                    >
                      {stat}
                    </p>
                    <p
                      className={`mb-3 text-[0.88rem] font-medium leading-snug ${
                        hi ? "text-[#6b6354]" : "text-zinc-800"
                      }`}
                    >
                      {goal}
                    </p>
                    <a
                      href={bibRef}
                      className={`font-mono text-[0.65rem] underline underline-offset-2 ${
                        hi ? "text-[#8b7355]/70" : "text-zinc-400"
                      }`}
                    >
                      {cite}
                    </a>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          id: "case-studies",
          label: "CASE STUDIES",
          content: (
            <>
              <h3 className="mb-3 text-[1.1rem] font-medium tracking-[-0.02em] text-zinc-950">
                Three themes emerged from studying how livestock transit and cargo tools hide risk.
              </h3>
              <p className="mb-6 w-full text-[0.95rem] leading-[1.75] text-zinc-600">
                I looked at livestock MTC applications, hauler insurance pages, and generic load-board
                UX. Most tools treat compliance as a badge, parties as one field, and haul profit as a
                single number. Those gaps became Tetonic&apos;s design principles.
              </p>

              <div className="mb-10 grid grid-cols-1 gap-3 lg:grid-cols-3">
                {[
                  {
                    word: "Compliance",
                    entries: [
                      {
                        name: "28-Hour Law",
                        desc: "Rest decides claim validity. Boards show it as a green chip with no countdown or denial link.",
                      },
                      {
                        name: "BQA density",
                        desc: "1.3 ft² / 100 lb sits in a PDF. Head-count boards never turn it into an overload flag.",
                      },
                    ],
                  },
                  {
                    word: "Parties / COI",
                    entries: [
                      {
                        name: "MTC forms",
                        desc: "Insured and carrier are different lines on paper. Onboarding collapses both into one field.",
                      },
                      {
                        name: "Specialty cargo",
                        desc: "Verified badges skip the expiry clock, the FMCSA 30-day window, and cross-board sharing.",
                      },
                    ],
                  },
                  {
                    word: "Economics",
                    entries: [
                      {
                        name: "Load boards",
                        desc: "75% of carriers wanted real shipper rates and margins, not one confident cell (Overdrive).",
                      },
                      {
                        name: "Settlement lag",
                        desc: "Cash lives in a spreadsheet: due / in / bal, with crunch marked as ???.",
                      },
                    ],
                  },
                ].map(({ word, entries }) => (
                  <div
                    key={word}
                    className="rounded-2xl border border-zinc-300/60 bg-transparent p-5 shadow-[0_2px_16px_-8px_rgba(0,0,0,0.08)]"
                  >
                    <p className="mb-4 font-mono text-[1.35rem] font-medium leading-none tracking-[-0.02em] text-[#8b7355]">
                      {word}
                    </p>
                    <ul className="space-y-3">
                      {entries.map(({ name, desc }) => (
                        <li key={name} className="text-[0.75rem] leading-relaxed text-zinc-500">
                          <span className="font-medium text-zinc-950">{name}:</span> {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          id: "ideation",
          label: "IDEATION",
          content: (
            <>
              <div className="mb-12">
                <h2 className="mb-2 text-[1.35rem] font-medium tracking-[-0.02em] text-zinc-950">
                  User flow
                </h2>
                <p className="mb-6 w-full text-[0.95rem] leading-[1.75] text-zinc-600">
                  Four flow charts. Certificate, COI, load range, and cash runway.
                </p>
                <TetonicUserFlows />
              </div>

              <div data-keep-colour className="mt-19">
                <h2 className="mb-2 text-[1.35rem] font-medium tracking-[-0.02em] text-zinc-950">
                  Design Decisions
                </h2>
                <p className="mb-8 w-full max-w-none text-[0.95rem] leading-[1.75] text-zinc-600">
                  Iterating on the elements that make risk visible instead of decorative. Polished
                  live in Cursor across Potential Shipping, Current Shipping, and Bank Calculator.
                </p>
                <TetonicIterationCards />
              </div>

              <div className="mt-19 mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    rule: "49 USC §80502",
                    signal: "28-hr rest window",
                    ui: "Column + hover diagram on Current Shipping",
                    bib: "#bib-28hour",
                  },
                  {
                    rule: "BQA density",
                    signal: "1.3 ft² / 100 lb",
                    ui: "Overload flag with horned +5% adj.",
                    bib: "#bib-bqa",
                  },
                  {
                    rule: "MTC parties",
                    signal: "Insured ≠ carrier",
                    ui: "Separate columns + shared hauler COI",
                    bib: "#bib-structure",
                  },
                  {
                    rule: "Shrink economics",
                    signal: "Weight loss = $",
                    ui: "Feeds best-to-worst net range",
                    bib: "#bib-shrink",
                  },
                ].map(({ rule, signal, ui, bib }) => (
                  <div
                    key={rule}
                    className="rounded-2xl border border-zinc-300/60 bg-white/[0.14] p-5 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.10),inset_0_1px_0_0_rgba(255,255,255,0.45)]"
                  >
                    <a
                      href={bib}
                      className="mb-2 block font-mono text-[9px] uppercase tracking-[0.18em] text-[#8b7355]/70 underline underline-offset-2"
                    >
                      {rule}
                    </a>
                    <p className="mb-1 text-[0.9rem] font-medium text-zinc-950">{signal}</p>
                    <p className="text-[0.75rem] leading-relaxed text-zinc-400">{ui}</p>
                  </div>
                ))}
              </div>

              <p className="mb-6 w-full text-[clamp(1.1rem,2.2vw,1.45rem)] font-medium leading-[1.25] tracking-[-0.03em] text-zinc-950">
                Audited livestock MTC apps, hauler insurance pages, and generic load-board UX.
              </p>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:items-stretch sm:gap-6">
                {[
                  {
                    stat: "28 hr",
                    insight:
                      "Every board audited kept rest status behind a hover tooltip. Nothing persistent, nothing that blocks a click.",
                    next: "Next: treat rest windows as underwriting signals that can block work",
                    bib: "#bib-28hour",
                  },
                  {
                    stat: "+5%",
                    insight:
                      "No board audited turned density into a row-level flag. Overload only shows up as a head count, never a risk state.",
                    next: "Next: encode overload as a board flag where the haul already is",
                    bib: "#bib-bqa",
                  },
                  {
                    stat: "30 day",
                    insight:
                      "COI badges read identical the day before and the day of lapse. No countdown UI carries the cancellation clock.",
                    next: "Next: one shared hauler COI that blocks both shipping boards",
                    bib: "#bib-fmcsa-coi",
                  },
                  {
                    stat: "75%",
                    insight:
                      "No board audited let a hauler expand a rate cell to see the cost inputs behind it. The number is the whole UI.",
                    next: "Next: best-to-worst ranges plus cash timing before crunch",
                    bib: "#bib-overdrive",
                  },
                ].map(({ stat, insight, next, bib }) => (
                  <div
                    key={stat}
                    className="flex h-full flex-col overflow-hidden rounded-xl border border-white/50 bg-white/[0.07] shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08),inset_0_1px_0_0_rgba(255,255,255,0.40)] ring-[0.5px] ring-black/[0.04] backdrop-blur-xl backdrop-saturate-110"
                  >
                    <div className="flex flex-1 flex-col bg-[#bd8535]/[0.06] px-5 py-4">
                      <p className="text-[0.82rem] leading-[1.65] text-zinc-800">
                        <span className="mb-1.5 block font-mono text-[1.4rem] font-medium leading-none tracking-[-0.03em] text-[#8b7355]">
                          {stat}
                        </span>
                        {insight}
                      </p>
                    </div>
                    <div className="mt-auto shrink-0 bg-white/[0.22] px-5 py-4">
                      <a
                        href={bib}
                        className="font-mono text-[0.7rem] tracking-[0.04em] text-[#8b7355]/70 transition-colors hover:text-[#6b6354]"
                      >
                        {next}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          id: "final-product",
          label: "FINAL PRODUCT",
          content: (
            <>
              <TetonicLiveDemo />
            </>
          ),
        },
        {
          id: "bibliography",
          label: "BIBLIOGRAPHY",
          content: (
            <>
              <div className="rounded-2xl bg-zinc-100/60 p-6 ring-1 ring-black/[0.05]">
                <ul className="space-y-5">
                  <li id="bib-28hour" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    49 U.S.C. § 80502. Transportation of animals (Twenty-Eight Hour Law). Animals may
                    not be confined more than 28 consecutive hours without unloading for feed, water,
                    and at least 5 consecutive hours of rest. See also{" "}
                    <a
                      href="https://www.nal.usda.gov/animal-health-and-welfare/twenty-eight-hour-law"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      USDA NAL overview
                    </a>
                    .{" "}
                    <a
                      href="https://uscode.house.gov/view.xhtml?edition=prelim&num=0&req=granuleid%3AUSC-prelim-title49-section80502"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      uscode.house.gov
                    </a>
                    .
                  </li>
                  <li id="bib-bqa" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    BQA Mature Cattle Hauling Loading Density Guidelines. Uses FASS guidance of 1.3
                    ft² per 100 lb for mature/fed cattle; increase space 5% for horned cattle.
                    Encoded as the overload signal in Current Shipping.{" "}
                    <a
                      href="https://www.bqa.org/Media/BQA/Docs/bqa-mature-cattle-hauling-loading-density-guidelines-updated_51523.pdf"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      PDF
                    </a>
                    .
                  </li>
                  <li id="bib-structure" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    IDEAL Agriculture &amp; Marine. &quot;Livestock Motor Truck Cargo.&quot; Broad Form vs
                    Specified Perils livestock transit coverage, plus death-only and related
                    endorsements. Application PDF shows how insured/carrier and coverage type are
                    underwritten in practice.{" "}
                    <a
                      href="https://www.idealam.com/agricultural-insurance/livestock-motor-truck-cargo"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Link
                    </a>
                    .{" "}
                    <a
                      href="https://www.idealam.com/applications/Livestock-Motor-Truck-Cargo_0716.pdf"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Application PDF
                    </a>
                    .
                  </li>
                  <li id="bib-shrink" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Iowa Beef Center. &quot;Shrinkage in Beef Cattle.&quot; Excretory vs tissue shrink;
                    weight loss in transit is financial exposure when livestock sells by the pound.{" "}
                    <a
                      href="https://www.iowabeefcenter.org/bch/ShrinkageBeefCattle.pdf"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      PDF
                    </a>
                    .
                  </li>
                  <li id="bib-coi" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Truck Guard. &quot;Livestock Hauling Insurance.&quot; Specialty livestock cargo vs
                    generic dry-van forms; mortality, injury, and shrink are distinct loss types.
                    Motivates treating hauler COI as a shared control across insured and carrier
                    parties.{" "}
                    <a
                      href="https://truckguardinsurance.com/services/livestock-hauling-insurance/"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Link
                    </a>
                    .
                  </li>
                  <li id="bib-fmcsa-coi" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    FMCSA financial responsibility. Insurers file BMC-91 / BMC-91X; cancellation
                    notice starts a 30-day window before coverage ends and operating authority can
                    drop. A verified badge cannot stand in for that clock.{" "}
                    <a
                      href="https://www.law.cornell.edu/cfr/text/49/387.313"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      49 CFR § 387.313
                    </a>
                    .{" "}
                    <a
                      href="https://li-public.fmcsa.dot.gov/LIVIEW/pkg_li_std_routines.prc_help?pn_pageid=12"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      FMCSA L&amp;I cancel help
                    </a>
                    .
                  </li>
                  <li id="bib-overdrive" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Overdrive. Owner-operator surveying on broker transparency: 75% of carriers
                    wanted shipper rates and broker margins to negotiate and avoid being
                    overcharged. Supports showing haul economics as a range, not one posted net.{" "}
                    <a
                      href="https://www.overdriveonline.com/business/article/15680834/seeing-what-the-shipper-paid-dat-does-broker-transparency"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      overdriveonline.com
                    </a>
                    .
                  </li>
                  <li id="bib-nng-status" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Nielsen Norman Group. &quot;Visibility of System Status.&quot; Users cannot decide next
                    actions when status is hidden or decorative. Supports treating 28-hr, density,
                    and COI as decision inputs, not badge chrome.{" "}
                    <a
                      href="https://www.nngroup.com/articles/visibility-system-status/"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      nngroup.com
                    </a>
                    .
                  </li>
                  <li id="bib-nng-indicators" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Nielsen Norman Group. &quot;Indicators, Validations, and Notifications.&quot; Indicators
                    are contextual and conditional; they should sit next to the content they
                    qualify. Informs why compliance chips fail when they are detached from
                    underwriting judgment.{" "}
                    <a
                      href="https://www.nngroup.com/articles/indicators-validations-notifications/"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      nngroup.com
                    </a>
                    .
                  </li>
                  <li id="bib-nng-dashboards" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Nielsen Norman Group. &quot;Dashboards: Making Charts and Graphs Easier to
                    Understand.&quot; Length and position read faster than angle or single KPI tiles.
                    Supports range bars and best-to-worst net over one decisive posted number.{" "}
                    <a
                      href="https://www.nngroup.com/articles/dashboards-preattentive/"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      nngroup.com
                    </a>
                    .
                  </li>
                  <li id="bib-nng-errors" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    Nielsen Norman Group. &quot;Error-Message Guidelines&quot; and &quot;10 Usability Heuristics
                    Applied to Complex Applications.&quot; Severe states should block progress with a
                    fix path nearby; soft warnings are for recoverable risk. Anchors Tetonic&apos;s
                    choice to block lapsed-COI work instead of smoothing it.{" "}
                    <a
                      href="https://www.nngroup.com/articles/error-message-guidelines/"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Error guidelines
                    </a>
                    .{" "}
                    <a
                      href="https://www.nngroup.com/articles/usability-heuristics-complex-applications/"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Complex apps
                    </a>
                    .
                  </li>
                  <li id="bib-insurance-ux" className="scroll-mt-24 text-[0.8rem] leading-relaxed text-zinc-500">
                    bolttech. &quot;How Quoting Software for Insurance Boosts Productivity.&quot; Carriers
                    without modern tooling see a baseline Net Promoter Score of 25-35 (some negative);
                    modernized quoting targets 55-65.{" "}
                    <a
                      href="https://bolttech.io/insights/quoting-software-for-insurance/"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      bolttech.io
                    </a>
                    . MeasuringU. &quot;The User Experience of Health Insurance Websites.&quot; 76% of
                    customers use insurer portals weekly; 29% cite poor UX as a barrier to using them.{" "}
                    <a
                      href="https://measuringu.com/ux-health-insurance/"
                      className="transition-colors text-[#8b7355] underline underline-offset-2 hover:text-[#6b6354]"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      measuringu.com
                    </a>
                    . Motivates treating Tetonic&apos;s outdoor legibility and shared-status UI as
                    productivity fixes, not cosmetic ones.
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
