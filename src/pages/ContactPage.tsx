import { Seo } from "@/components/seo"
import { ContactForm } from "@/components/contact-form"
import { PageHero } from "@/components/page-hero"
import { brand } from "@/lib/content"
import { absoluteUrl, pageTitle } from "@/lib/seo"

const kicker = "font-mono text-[12px] font-bold uppercase tracking-[0.24em]"

const channels = [
  {
    label: "ADMISSIONS",
    value: brand.admissionsEmail,
    href: `mailto:${brand.admissionsEmail}`,
    note: "Applications, program guidance, cohort scheduling and tuition.",
  },
  {
    label: "PARTNERSHIPS",
    value: "partners@tekforge.org",
    href: "mailto:partners@tekforge.org",
    note: "Hiring pipelines, lab sponsorship, curriculum review and agency work.",
  },
  {
    label: "PHONE",
    value: brand.enterprisePhone,
    href: "tel:+18005553673",
    note: "Enterprise and agency enquiries. Admissions is handled over email.",
  },
  {
    label: "LOCATION",
    value: brand.address[0],
    href: null,
    note: "Online-first delivery, worldwide. Institutional events hosted across hubs.",
  },
]

export default function ContactPage() {
  const title = pageTitle("Contact")
  const description =
    "Talk to a human at TEKFORGE — admissions, curriculum, partnerships and institutional enquiries."
  const url = absoluteUrl("/contact")

  return (
    <>
      <Seo title={title} description={description} canonical={url} />

      <PageHero
        index="06"
        label="Contact"
        ghost="Contact"
        title={
          <>
            Talk to
            <br />
            an engineer.
          </>
        }
        lede="No sales funnel. Messages route to the admissions team and, where relevant, to the mentor who owns the program you are asking about."
        meta={["Response // 2 working days", "Online-first // Global"]}
      />

      <section className="bg-surface py-20 md:py-28">
        <div className="shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <p className={`${kicker} text-forge`}>Message Channel</p>
            <h2 className="mt-5 font-display text-[36px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian">
              Send a detailed message.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600">
              The more specific you are about what you have built and what you want to build, the
              more useful the reply.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="space-y-3">
            {channels.map((channel) => (
              <div
                key={channel.label}
                className="rounded-2xl border border-line bg-white p-6 shadow-card"
              >
                <p className={`${kicker} text-forge`}>{channel.label}</p>
                {channel.href ? (
                  <a
                    href={channel.href}
                    className="mt-3 block font-display text-lg font-bold tracking-[-0.01em] break-all text-obsidian hover:text-forge"
                  >
                    {channel.value}
                  </a>
                ) : (
                  <p className="mt-3 font-display text-lg font-bold tracking-[-0.01em] text-obsidian">
                    {channel.value}
                  </p>
                )}
                <p className="mt-2 text-[13px] leading-6 text-steel">{channel.note}</p>
              </div>
            ))}

            <div className="forge-gradient flex flex-col justify-between rounded-2xl p-6 text-white">
              <p className={`${kicker} text-white/80`}>Admissions</p>
              <p className="mt-3 font-display text-2xl leading-none font-extrabold tracking-[-0.02em] uppercase">
                Enrollment Open
              </p>
              <p className="mt-3 text-[13px] leading-6 text-white/85">
                Registration opens in stages — message admissions to join the waitlist and be
                notified first.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
