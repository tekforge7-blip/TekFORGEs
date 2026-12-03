import { Seo } from "@/components/seo"
import { Link } from "react-router-dom"
import { PageHero } from "@/components/page-hero"
import { absoluteUrl, pageTitle } from "@/lib/seo"

const kicker = "font-mono text-[12px] font-bold uppercase tracking-[0.24em]"

const pillars = [
  {
    title: "Demo Day Showcase",
    body: "A recurring milestone where learners present completed work publicly — proof over promises.",
  },
  {
    title: "Alumni Network",
    body: "A growing network of graduates who keep building, hiring and mentoring long after cohort end.",
  },
  {
    title: "Open Source Guild",
    body: "Collaborative, public-interest engineering where members ship and maintain real projects.",
  },
  {
    title: "Mentorship Network",
    body: "Working engineers and industry professionals guiding the next cohort through practice.",
  },
  {
    title: "Industry Hackathons",
    body: "Time-boxed builds that push practical skills against real, time-constrained problems.",
  },
]

const journey = [
  "Discover TEKFORGE",
  "Explore available programs",
  "Review course details",
  "Submit an application or registration",
  "Complete admission requirements",
  "Pay tuition or confirm sponsorship",
  "Receive onboarding information",
  "Access learning materials",
  "Participate in classes and activities",
  "Complete assignments and projects",
  "Complete final assessments",
  "Receive an eligible certificate",
  "Join the alumni / community network",
]

export default function CommunityPage() {
  const title = pageTitle("Community")
  const description =
    "A community of builders — demo days, alumni, open source, mentorship and hackathons."
  const url = absoluteUrl("/community")

  return (
    <>
      <Seo title={title} description={description} canonical={url} />

      <PageHero
        index="05"
        label="Community"
        title={
          <>
            Built by people
            <br />
            who build.
          </>
        }
        lede="TEKFORGE is more than a course catalogue — it is a community of learners, mentors and industry builders who make work visible and lift each other forward."
        meta={["Demo day", "Alumni", "Open source"]}
        ghost="Community"
      />

      {/* Pillars */}
      <section className="bg-white py-20 md:py-28">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>What We Run</p>
            <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian">
              Five ways to stay in the forge.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <div key={p.title} className="rounded-2xl border border-line bg-surface p-7">
                <span className="font-display text-[15px] font-extrabold text-forge">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-[20px] font-bold text-obsidian">{p.title}</h3>
                <p className="mt-3 text-[14px] leading-6 text-slate-600">{p.body}</p>
              </div>
            ))}

            {/* CTA tile */}
            <div className="forge-gradient flex flex-col justify-between rounded-2xl p-7 text-white">
              <div>
                <span className="font-display text-[15px] font-extrabold text-white/80">Next</span>
                <h3 className="mt-4 font-display text-[20px] font-bold">Join the community.</h3>
                <p className="mt-3 text-[14px] leading-6 text-white/85">
                  Attend the next Demo Day, meet the cohort, and see completed work first-hand.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.1em] text-obsidian transition hover:bg-surface"
              >
                Get Involved <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Student journey */}
      <section id="alumni" className="scroll-mt-24 bg-surface py-20 md:py-28">
        <div className="shell">
          <div className="max-w-3xl">
            <p className={`${kicker} text-forge`}>Student Journey</p>
            <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian">
              From first click to alumni network.
            </h2>
          </div>

          <ol className="mt-12 grid gap-x-8 gap-y-4 md:grid-cols-2">
            {journey.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-4 rounded-xl border border-line bg-white px-5 py-4"
              >
                <span className="mt-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-forge">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[14px] font-medium text-obsidian">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
