import { Seo } from "@/components/seo"
import { Link } from "react-router-dom"
import {
  academicDivisions,
  brand,
  enterprise,
  evidence,
  growthStages,
  hero,
  institutionalDifference,
  programFinder,
  visionCallout,
} from "@/lib/content"
import { absoluteUrl, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo"

/* -------------------------------------------------------------------------- */
/*  Shared primitives — tuned to the Tekforge2 Figma.                          */
/* -------------------------------------------------------------------------- */

const btn =
  "inline-flex items-center justify-center gap-2 rounded-[12px] font-bold transition active:scale-[0.98]"

const btnPrimary = `${btn} bg-forge px-7 py-3.5 text-[14px] text-white shadow-[0_10px_20px_-5px_rgba(255,59,0,0.45)] hover:bg-forge-deep`
const btnPrimarySm = `${btn} bg-forge px-6 py-3 text-[12px] uppercase tracking-[0.06em] text-white hover:bg-forge-deep`
const btnGhost = `${btn} bg-surface px-7 py-3.5 text-[14px] text-obsidian hover:bg-line`
const btnWhite = `${btn} bg-white px-7 py-3.5 text-[14px] text-obsidian hover:bg-surface`

const kicker =
  "inline-flex items-center gap-2.5 font-mono text-[12px] font-bold uppercase tracking-[0.24em]"

/* Soft orange decorative blob used behind sections (Figma "Overlay + Blur"). */
function Blob({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full bg-forge/20 blur-3xl ${className ?? ""}`}
    />
  )
}

export default function HomePage() {
  return (
    <>
      <Seo
        title={DEFAULT_TITLE}
        description={DEFAULT_DESCRIPTION}
        canonical={absoluteUrl("/")}
        keywords={[
          "TEKFORGE",
          "technology institution",
          "applied engineering",
          "distributed systems",
          "ML inference",
          "cloud platform",
          "Lagos",
        ]}
        robots="index,follow"
      />

      {/* ================================================================ */}
      {/* 01 — Hero                                                         */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden bg-white pb-14 pt-12 sm:pb-16 sm:pt-14 md:pb-24 md:pt-20">
        <Blob className="right-[-140px] top-[40px] h-[220px] w-[320px] sm:h-[300px] sm:w-[520px] md:right-[-120px] md:top-[60px] md:h-[360px] md:w-[720px]" />

        <div className="shell relative">
          <div className="mx-auto max-w-5xl">
            {/* Kicker */}
            <div className="flex items-center justify-center gap-3">
              <span className="h-0.5 w-5 bg-forge" aria-hidden="true" />
              <p className="text-center font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-steel sm:text-[12px] sm:tracking-[0.2em]">
                {hero.kicker}
              </p>
            </div>

            {/* Headline — Plus Jakarta Sans 800 (not Syne) */}
            <h1 className="mt-5 text-center font-sans text-[clamp(2.2rem,9vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-obsidian sm:mt-6 sm:leading-[1.04]">
              <span className="block">
                We Forge{" "}
                <span className="inline-block rounded-full bg-forge px-3 py-1 align-baseline text-white sm:px-4">
                  Tomorrow&apos;s Most
                </span>
              </span>
              <span className="mt-1 block">
                Wanted{" "}
                <span className="inline-block rounded-full bg-obsidian px-3 py-1 align-baseline text-white sm:px-4">
                  Tech Talent.
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-center text-[16px] leading-7 font-medium text-[#475569] sm:mt-7 sm:text-[20px] sm:leading-8">
              {hero.subtext}
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-4">
              <Link to={hero.ctas[0].href} className={`${btnPrimary} w-full sm:w-auto`}>
                {hero.ctas[0].label} <span aria-hidden="true">→</span>
              </Link>
              <Link to={hero.ctas[1].href} className={`${btnGhost} w-full sm:w-auto`}>
                {hero.ctas[1].label} <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <Link
              to={hero.capabilityLink.href}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 text-center font-mono text-[11px] font-semibold tracking-[0.04em] text-steel underline-offset-4 hover:underline sm:mt-8 sm:text-[12px]"
            >
              {hero.capabilityLink.label} <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Audience cards */}
          <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2">
            {hero.cards.map((card) => (
              <Link
                key={card.kicker}
                to={card.href}
                className="group relative overflow-hidden rounded-3xl bg-surface p-6 transition hover:shadow-[0_18px_40px_-18px_rgba(15,23,42,0.3)] sm:p-8"
              >
                <Blob className="right-[-60px] top-[-60px] h-[176px] w-[176px]" />
                <div className="relative">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-forge">
                    {card.kicker}
                  </p>
                  <h2 className="mt-4 whitespace-pre-line font-display text-[26px] font-extrabold leading-[1.12] tracking-[-0.02em] text-obsidian sm:text-[30px]">
                    {card.title}
                  </h2>
                  <p className="mt-4 max-w-md text-[14px] leading-6 text-[#475569]">{card.body}</p>
                  <span className="mt-6 inline-flex items-center gap-2.5 text-[14px] font-bold text-obsidian group-hover:text-forge">
                    {card.link}
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forge text-white">
                      <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Value strip */}
          <ul className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            {hero.strip.map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-[12px] font-bold text-[#334155]"
              >
                <span
                  className={`h-2 w-2 ${i < 2 ? "bg-forge" : "bg-steel"}`}
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 02 — Institutional Difference                                    */}
      {/* ================================================================ */}
      <section className="bg-surface py-20 md:py-24">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>{institutionalDifference.kicker}</p>
            <h2 className="mt-5 whitespace-pre-line font-display text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em] text-obsidian">
              {institutionalDifference.title}
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-[#475569]">
              {institutionalDifference.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {institutionalDifference.cards.map((card) => (
              <div key={card.index} className="rounded-3xl bg-white p-6 sm:p-7">
                <span className="font-mono text-[20px] font-bold text-forge">{card.index}</span>
                <h3 className="mt-3 whitespace-pre-line text-[18px] font-bold leading-snug text-obsidian">
                  {card.title}
                </h3>
                <p className="mt-3 text-[12px] leading-5 text-[#475569]">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 03 — Academic Architecture                                       */}
      {/* ================================================================ */}
      <section className="bg-white py-20 md:py-24">
        <div className="shell">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="max-w-3xl">
              <p className={`${kicker} text-forge`}>LONG-TERM ACADEMIC ARCHITECTURE</p>
              <h2 className="mt-5 font-display text-[clamp(2rem,8vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-obsidian sm:leading-[1.05]">
                Six Academic Divisions.
                <br />
                Fifty-Four Programs.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-6 text-[#475569]">
              TEKFORGE organizes its educational capabilities into 6 comprehensive schools spanning
              creative, technical, operational, and management domains.
            </p>
          </div>

          {/* Division tabs */}
          <div className="mt-8 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:mt-10 sm:flex-wrap sm:overflow-visible sm:pb-0 [&::-webkit-scrollbar]:hidden">
            <span className="inline-flex shrink-0 items-center rounded-full bg-forge px-4 py-2.5 text-[12px] font-bold text-white sm:px-5">
              All Schools (6)
            </span>
            {academicDivisions.map((d) => (
              <span
                key={d.id}
                className="inline-flex shrink-0 items-center rounded-full bg-[#f1f5f9] px-4 py-2.5 text-[12px] font-bold text-[#334155] sm:px-5"
              >
                {d.school}
              </span>
            ))}
          </div>

          {/* Division cards — 2 column grid matching Figma */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {academicDivisions.map((d) => (
              <article key={d.id} className="flex flex-col rounded-3xl bg-surface p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[12px] font-bold uppercase tracking-[0.16em] text-forge">
                    {d.school.replace(/^School (\d+).*$/, "SCHOOL $1")}
                  </span>
                  <span className="shrink-0 rounded-full bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#475569]">
                    {d.programs} Programs
                  </span>
                </div>
                <h3 className="mt-4 whitespace-pre-line font-display text-[22px] font-extrabold leading-[1.15] text-obsidian sm:text-[24px]">
                  {d.name}
                </h3>
                <p className="mt-3 text-[13px] leading-6 text-[#475569] sm:text-[12px] sm:leading-5">{d.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {d.list.map((p) => (
                    <li
                      key={p}
                      className="rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#1e293b]"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col items-start gap-2 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-mono text-[11px] text-steel sm:text-[12px]">Division Prospectus Available</p>
                  <Link
                    to="/academy"
                    className="text-[12px] font-bold text-forge hover:text-forge-deep"
                  >
                    View Division Syllabus <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 04 — Program Finder                                              */}
      {/* ================================================================ */}
      <section className="bg-surface py-20 md:py-24">
        <div className="shell">
          <div className="relative overflow-hidden rounded-3xl bg-white p-6 sm:p-8 md:p-10">
            <Blob className="right-[-60px] top-[-30px] h-[180px] w-[180px] sm:right-[-80px] sm:top-[-40px] sm:h-[320px] sm:w-[320px]" />

            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className={`${kicker} text-forge`}>{programFinder.kicker}</p>
                <h2 className="mt-4 whitespace-pre-line font-display text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-obsidian sm:text-[30px] sm:leading-[1.12]">
                  {programFinder.title}
                </h2>
                <p className="mt-3 max-w-md text-[14px] leading-6 text-[#475569]">
                  {programFinder.subtitle}
                </p>
              </div>

              <div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {programFinder.fields.map((field) => (
                    <label key={field.label} className="block">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569]">
                        {field.label}
                      </span>
                      <span className="mt-2 flex items-center justify-between rounded-[12px] bg-surface px-4 py-3">
                        <span className="min-w-0 truncate pr-2 text-[12px] font-medium text-obsidian">{field.options[0]}</span>
                        <span className="shrink-0 text-steel" aria-hidden="true">
                          ▾
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
                <Link to="/academy" className={`${btnPrimarySm} mt-5 w-full sm:w-auto`}>
                  {programFinder.cta} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 05 — Growth Stages (light)                                       */}
      {/* ================================================================ */}
      <section className="bg-surface py-20 md:py-24">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>{growthStages.kicker}</p>
            <h2 className="mt-5 whitespace-pre-line font-display text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em] text-obsidian">
              {growthStages.title}
            </h2>
            <p className="mt-4 max-w-2xl text-[14px] leading-6 text-[#475569]">
              {growthStages.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {growthStages.stages.map((stage) => (
              <div key={stage.index} className="rounded-3xl bg-white p-6">
                <span className="font-mono text-[12px] font-bold text-forge">
                  STAGE {stage.index}
                </span>
                <h3 className="mt-3 font-display text-[20px] font-extrabold leading-tight text-obsidian">
                  {stage.name}
                </h3>
                <p className="mt-3 text-[12px] leading-5 text-[#475569]">{stage.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 06 — Growth Stages (dark)                                        */}
      {/* ================================================================ */}
      <section className="bg-obsidian py-20 text-white md:py-24">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>{growthStages.kicker}</p>
            <h2 className="mt-5 whitespace-pre-line font-display text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em]">
              {growthStages.title}
            </h2>
            <p className="mt-4 max-w-2xl text-[14px] leading-6 text-[#94a3b8]">
              {growthStages.subtitle}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {growthStages.stages.map((stage) => (
              <div key={stage.index} className="rounded-3xl bg-[#121f38] p-6">
                <span className="font-mono text-[12px] font-bold text-forge">
                  STAGE {stage.index}
                </span>
                <h3 className="mt-3 font-display text-[20px] font-extrabold leading-tight text-white">
                  {stage.name}
                </h3>
                <p className="mt-3 text-[12px] leading-5 text-[#94a3b8]">{stage.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 07 — Enterprise                                                  */}
      {/* ================================================================ */}
      <section className="bg-white py-20 md:py-24">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className={`${kicker} text-forge`}>{enterprise.kicker}</p>
              <h2 className="mt-5 font-display text-[36px] font-extrabold leading-[1.1] tracking-[-0.02em] text-obsidian">
                {enterprise.title}
              </h2>

              <ul className="mt-9 space-y-6">
                {enterprise.bullets.map((b) => (
                  <li key={b.title} className="flex gap-4">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forge/10 text-forge"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-forge" />
                    </span>
                    <div>
                      <h3 className="text-[14px] font-bold text-obsidian">{b.title}</h3>
                      <p className="mt-1 text-[12px] leading-5 text-[#475569]">{b.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to="/agency" className={btnPrimarySm}>
                  Engage Our Agency <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/community"
                  className="text-[12px] font-bold text-obsidian underline underline-offset-4 hover:text-forge"
                >
                  Review Talent Rosters <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            {/* Talent specification card */}
            <aside className="rounded-3xl bg-obsidian p-8 text-white">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center rounded-full bg-forge px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                  {enterprise.card.badge}
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-forge">
                  {enterprise.card.pod}
                </span>
              </div>

              <ul className="mt-8 space-y-6">
                {enterprise.card.squads.map((squad) => (
                  <li key={squad.name} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
                    <h3 className="text-[14px] font-bold text-white">{squad.name}</h3>
                    <p className="mt-1.5 font-mono text-[12px] text-[#94a3b8]">{squad.stack}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-6 flex items-center gap-3 font-mono text-[11px] text-[#94a3b8]">
                <span className="h-1.5 w-1.5 rounded-full bg-forge" aria-hidden="true" />
                {enterprise.card.deploymentLabel} — {enterprise.card.deploymentValue}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 08 — Evidence                                                    */}
      {/* ================================================================ */}
      <section className="bg-surface py-20 md:py-24">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
            <div>
              <p className={`${kicker} text-forge`}>{evidence.kicker}</p>
              <h2 className="mt-5 font-display text-[48px] font-extrabold leading-[1.05] tracking-[-0.02em] text-obsidian">
                {evidence.title}
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-6 text-[#475569]">{evidence.body}</p>

              <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8">
                {evidence.stats.map((s) => (
                  <div key={s.label}>
                    <p
                      className={`font-display text-[36px] font-extrabold leading-none ${
                        "accent" in s && s.accent ? "text-forge" : "text-obsidian"
                      }`}
                    >
                      {s.value}
                    </p>
                    <p className="mt-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#475569]">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Demo day card */}
            <article className="relative overflow-hidden rounded-3xl bg-obsidian p-8 text-white md:p-10">
              <span className="inline-flex items-center rounded-full bg-forge px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                {evidence.badge}
              </span>
              <h3 className="mt-6 whitespace-pre-line font-display text-[36px] font-extrabold leading-[1.1] tracking-[-0.02em]">
                {evidence.heading}
              </h3>
              <p className="mt-4 max-w-md text-[14px] leading-6 text-[#94a3b8]">
                {evidence.body}
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1426]">
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-forge/20 via-transparent to-obsidian">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-white/40">
                    Project Showcase
                  </span>
                </div>
                <div className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="text-[14px] font-bold text-white">Demo Day Cohort</p>
                    <p className="mt-0.5 font-mono text-[12px] text-[#94a3b8]">
                      Capstone systems presented to industry evaluators
                    </p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forge/20 text-forge">
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link to={evidence.link.href} className={btnPrimarySm}>
                  {evidence.link.label} <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/community#alumni"
                  className="text-[12px] font-bold text-white underline underline-offset-4 hover:text-forge"
                >
                  Explore alumni network
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* 09 — Vision callout                                              */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden bg-surface py-20 md:py-24">
        <Blob className="left-1/2 top-1/2 h-[250px] w-[500px] -translate-x-1/2 -translate-y-1/2" />
        <div className="shell relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className={`${kicker} justify-center text-forge`}>{visionCallout.kicker}</p>
            <h2 className="mt-5 whitespace-pre-line font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-obsidian">
              {visionCallout.title}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[14px] leading-6 text-[#475569]">
              {visionCallout.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link to={visionCallout.ctas[0].href} className={btnPrimary}>
                {visionCallout.ctas[0].label} <span aria-hidden="true">→</span>
              </Link>
              <Link
                to={visionCallout.ctas[1].href}
                className="text-[14px] font-bold text-obsidian underline underline-offset-4 hover:text-forge"
              >
                {visionCallout.ctas[1].label}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
