import { Seo } from "@/components/seo"
import { Link } from "react-router-dom"
import { PageHero } from "@/components/page-hero"
import { enterprise } from "@/lib/content"
import { absoluteUrl, pageTitle } from "@/lib/seo"

const kicker = "font-mono text-[12px] font-bold uppercase tracking-[0.24em]"

const opportunities = [
  "Guest instructors",
  "Industry mentorship",
  "Corporate training",
  "Sponsored programs",
  "Practical industry projects",
  "Internship opportunities",
  "Student showcases",
  "Recruitment partnerships",
]

export default function AgencyPage() {
  const title = pageTitle("Agency")
  const description =
    "Dedicated engineering pods, full-cycle product development and vetted talent deployment."
  const url = absoluteUrl("/agency")

  return (
    <>
      <Seo title={title} description={description} canonical={url} />

      <PageHero
        index="04"
        label="Agency"
        title={
          <>
            Enterprise
            <br />
            engineering.
          </>
        }
        lede="TEKFORGE deploys vetted engineering talent and builds custom digital products — from dedicated pods to full-cycle delivery."
        meta={["Verified pods", "Under 7 days to deploy", "Full-cycle builds"]}
        ghost="Agency"
      />

      {/* Services + Talent spec */}
      <section className="bg-white py-20 md:py-28">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <p className={`${kicker} text-forge`}>{enterprise.kicker}</p>
              <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian">
                {enterprise.title}
              </h2>

              <ul className="mt-9 space-y-6">
                {enterprise.bullets.map((b) => (
                  <li key={b.title} className="flex gap-4">
                    <span
                      className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forge/10 text-forge"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-forge" />
                    </span>
                    <div>
                      <h3 className="font-display text-[18px] font-bold text-obsidian">{b.title}</h3>
                      <p className="mt-1 text-[14px] leading-6 text-slate-600">{b.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-forge px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_20px_-5px_rgba(255,59,0,0.45)] transition hover:bg-forge-deep"
                >
                  Engage Our Agency <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/community"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-obsidian transition hover:border-obsidian/25"
                >
                  Review Talent Rosters <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>

            {/* Talent specification card */}
            <aside id="rosters" className="scroll-mt-24 rounded-3xl bg-obsidian p-8 text-white md:p-10 lg:sticky lg:top-32">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center rounded-md border border-forge/30 bg-forge/10 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-forge">
                  {enterprise.card.badge}
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-forge">
                  {enterprise.card.pod}
                </span>
              </div>

              <ul className="mt-8 space-y-6">
                {enterprise.card.squads.map((squad) => (
                  <li key={squad.name} className="border-b border-white/10 pb-6 last:border-0 last:pb-0">
                    <h3 className="font-display text-[17px] font-bold text-white">{squad.name}</h3>
                    <p className="mt-1.5 font-mono text-[11px] leading-5 text-white/50">{squad.stack}</p>
                  </li>
                ))}
              </ul>

              <p className="mt-8 flex items-center gap-3 rounded-xl bg-white/[0.05] px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-white/70">
                <span className="h-1.5 w-1.5 rounded-full bg-forge" aria-hidden="true" />
                {enterprise.card.deploymentLabel} — {enterprise.card.deploymentValue}
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* Partnership opportunities */}
      <section id="product" className="scroll-mt-24 bg-surface py-20 md:py-28">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>Partnership Opportunities</p>
            <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian">
              Ways to collaborate with TEKFORGE.
            </h2>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {opportunities.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-line bg-white px-5 py-4"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forge/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-forge" aria-hidden="true" />
                </span>
                <span className="text-[14px] font-medium text-obsidian">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
