import { Seo } from "@/components/seo"
import { PageHero } from "@/components/page-hero"
import { brand } from "@/lib/content"
import { absoluteUrl, pageTitle } from "@/lib/seo"

const kicker = "font-mono text-[12px] font-bold uppercase tracking-[0.24em]"

const philosophy = ["Learn", "Experiment", "Build", "Solve", "Innovate"]

const principles = [
  {
    index: "01",
    title: "Practical Learning",
    body: "Education must extend beyond theoretical understanding. Learners actively apply what they study through exercises, assignments and practical projects.",
  },
  {
    index: "02",
    title: "Problem-Solving",
    body: "Learners develop the ability to identify problems, analyse situations and create effective, real-world solutions.",
  },
  {
    index: "03",
    title: "Relevant Tech",
    body: "Our learning programs stay connected to relevant technologies, industry developments and practical applications.",
  },
  {
    index: "04",
    title: "Confidence by Creation",
    body: "Confidence develops through the process of making, testing, improving and demonstrating real work.",
  },
]

export default function AboutPage() {
  const title = pageTitle("About")
  const description = "TEKFORGE is a technology education and applied innovation institution."
  const url = absoluteUrl("/about")

  return (
    <>
      <Seo
        title={title}
        description={description}
        canonical={url}
      />

      <PageHero
        index="02"
        label="About"
        title={
          <>
            The institution
            <br />
            behind the forge.
          </>
        }
        lede="TEKFORGE is a technology education and innovation institution established to bridge the gap between theoretical knowledge and practical technical execution."
        meta={["Online-first", "Launch target // January 2027", "Multidisciplinary"]}
        ghost="About"
      />

      {/* Mission & Vision */}
      <section className="bg-white py-20 md:py-28">
        <div className="shell">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-8 md:p-10">
              <p className={`${kicker} text-forge`}>Mission</p>
              <h2 className="mt-4 font-display text-[24px] font-bold leading-snug tracking-[-0.02em] text-obsidian">
                “To make technology education deeply accessible and relentlessly practical.”
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-slate-600">
                By equipping individuals with foundational technical knowledge, active execution
                abilities, creative ingenuity, and high-order problem solving.
              </p>
            </div>
            <div className="rounded-2xl bg-obsidian p-8 md:p-10">
              <p className={`${kicker} text-forge`}>Vision</p>
              <h2 className="mt-4 font-display text-[24px] font-bold leading-snug tracking-[-0.02em] text-white">
                “To become a globally recognized technology education and innovation powerhouse.”
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-white/60">
                Graduating agile, self-directed builders who deploy real solutions to modern
                technical and societal challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-surface py-20 md:py-28">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>Institutional Philosophy</p>
            <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian">
              Don&apos;t just learn technology. Learn to build with it.
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-slate-600">
              Knowledge alone is insufficient if learners cannot apply it, experiment with it, or
              use it to solve meaningful problems.
            </p>
          </div>

          <ol className="mt-12 flex flex-wrap items-center gap-3">
            {philosophy.map((step, i) => (
              <li key={step} className="flex items-center gap-3">
                <span className="rounded-full bg-obsidian px-5 py-2.5 font-display text-[15px] font-bold text-white">
                  {step}
                </span>
                {i < philosophy.length - 1 ? (
                  <span className="font-display text-[20px] font-bold text-forge" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core principles */}
      <section className="bg-white py-20 md:py-28">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>Core Institutional Principles</p>
            <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian">
              Four principles shape everything we build.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <div key={p.index} className="rounded-2xl border border-line bg-surface p-7">
                <span className="font-display text-[15px] font-extrabold text-forge">{p.index}</span>
                <h3 className="mt-4 font-display text-[20px] font-bold text-obsidian">{p.title}</h3>
                <p className="mt-3 text-[14px] leading-6 text-slate-600">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governing principle */}
      <section className="bg-ink py-20 md:py-28">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className={`${kicker} text-forge`}>Governing Principle</p>
            <blockquote className="mt-6 font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
              “TEKFORGE exists to develop people who can turn knowledge into execution and
              execution into meaningful solutions.”
            </blockquote>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
              {brand.tagline} · {brand.campaign}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
