import { Seo } from "@/components/seo"
import { Link } from "react-router-dom"
import { PageHero } from "@/components/page-hero"
import { academicDivisions } from "@/lib/content"
import { absoluteUrl, pageTitle } from "@/lib/seo"

const kicker = "font-mono text-[12px] font-bold uppercase tracking-[0.24em]"

const methodology = [
  "Instructor-led sessions",
  "Recorded supplementary lessons",
  "Guided exercises",
  "Practical assignments",
  "Independent study",
  "Group collaboration",
  "Instructor feedback",
  "Portfolio development",
  "Final projects",
]

export default function AcademyPage() {
  const title = pageTitle("Academy")
  const description = "Six academic divisions. Fifty-four programs, delivered project-first."
  const url = absoluteUrl("/academy")

  return (
    <>
      <Seo title={title} description={description} canonical={url} />

      <PageHero
        index="03"
        label="Academy"
        title={
          <>
            Six divisions.
            <br />
            Fifty-four programs.
          </>
        }
        lede="TEKFORGE organizes its educational capabilities into 6 comprehensive schools spanning creative, technical, operational, and management domains."
        meta={["54 programs", "6 divisions", "Project-driven"]}
        ghost="Academy"
      />

      {/* Divisions */}
      <section id="divisions" className="scroll-mt-24 bg-white py-20 md:py-28">
        <div className="shell">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {academicDivisions.map((d) => (
              <article
                key={d.id}
                className="flex flex-col rounded-2xl border border-line bg-surface p-7"
              >
                <div className="flex items-center justify-between">
                  <span className={`${kicker} text-forge`}>{d.school}</span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                    {d.programs} Programs
                  </span>
                </div>
                <h2 className="mt-4 font-display text-[22px] font-bold leading-tight text-obsidian">
                  {d.name}
                </h2>
                <p className="mt-3 text-[14px] leading-6 text-slate-600">{d.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {d.list.map((p) => (
                    <li
                      key={p}
                      className="rounded-md border border-line bg-white px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-slate-600"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto border-t border-line pt-5">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                    Division Prospectus Available
                  </p>
                  <Link
                    to="/contact"
                    className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-forge hover:text-forge-deep"
                  >
                    View Division Syllabus <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section id="methodology" className="scroll-mt-24 bg-surface py-20 md:py-28">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>Learning Methodology</p>
            <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian">
              Practical and project-oriented, end to end.
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600">
              The preferred educational model is practical and project-oriented. A typical learning
              experience may include:
            </p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {methodology.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-xl border border-line bg-white px-5 py-4"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forge/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-forge" aria-hidden="true" />
                </span>
                <span className="text-[14px] font-medium text-obsidian">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Admissions CTA */}
      <section id="admissions" className="scroll-mt-24 bg-white py-20 md:py-28">
        <div className="shell">
          <div className="forge-gradient relative overflow-hidden rounded-3xl p-10 text-white md:p-16">
            <div className="relative max-w-2xl">
              <p className={`${kicker} text-white/80`}>Admissions & Tuition</p>
              <h2 className="mt-5 font-display text-[36px] font-extrabold leading-[1.02] tracking-[-0.02em]">
                Find your program and start building.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/85">
                Admissions is simple and transparent: register, review your program, and confirm
                your place for the next cohort.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-obsidian transition hover:bg-surface"
                >
                  Apply For Next Cohort <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/community"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white/10"
                >
                  Explore the Community <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
