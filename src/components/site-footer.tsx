import { Link } from "react-router-dom"
import { ForgeMark } from "@/components/logo"
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon, InstagramIcon, XIcon, YouTubeIcon } from "@/components/icons"
import { brand, footerColumns, navigation } from "@/lib/content"

const socials = [
  { label: "WhatsApp", href: "#", Icon: WhatsAppIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
  { label: "X (Twitter)", href: "#", Icon: XIcon },
  { label: "YouTube", href: "#", Icon: YouTubeIcon },
]

const legal = ["Privacy Policy", "Terms and Conditions", "Academic Code"]

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface pb-12 pt-16">
      <div className="shell">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {/* Brand column */}
          <div className="col-span-2 flex flex-col gap-4">
            <Link to="/" aria-label="TEKFORGE — home" className="inline-flex w-fit items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl border border-[#24272b] bg-ink">
                <ForgeMark className="h-[26px] w-auto text-forge" />
              </span>
              <span className="font-display text-[20px] font-extrabold tracking-[-0.5px]">
                <span className="text-obsidian">TEK</span>
                <span className="text-forge">FORGE</span>
              </span>
            </Link>

            <p className="max-w-sm text-[12px] leading-[19.5px] text-slate-600">
              A premier technology education and applied innovation institution forging high-demand
              engineering talent and enterprise-grade software solutions.
            </p>

            <div className="flex flex-col gap-2 pt-2">
              <div className="flex items-center gap-2">
                <MailIcon className="h-5 w-[14px] shrink-0 text-forge" />
                <span className="font-mono text-[12px] text-slate-700">Admissions:</span>
                <a
                  href={`mailto:${brand.admissionsEmail}`}
                  className="font-mono text-[12px] font-bold text-forge hover:text-forge-deep"
                >
                  {brand.admissionsEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <PhoneIcon className="h-5 w-[14px] shrink-0 text-forge" />
                <span className="font-mono text-[12px] text-slate-700">Enterprise:</span>
                <span className="font-mono text-[12px] font-bold text-obsidian">{brand.enterprisePhone}</span>
              </div>
              <div className="flex items-start gap-2">
                <PinIcon className="mt-0.5 h-5 w-[14px] shrink-0 text-forge" />
                <div className="flex flex-col">
                  <span className="font-mono text-[12px] leading-4 text-slate-700">Innovation Hub:</span>
                  <span className="font-mono text-[12px] leading-4 text-slate-700">
                    100 Innovation Way, Tech
                    <br />
                    District, SF, CA
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex size-8 items-center justify-center rounded-lg border border-line bg-white shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition hover:border-forge/30"
                >
                  <Icon className="size-4 text-slate-700" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="font-mono text-[12px] font-bold uppercase tracking-[0.05em] text-obsidian">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="text-[12px] text-slate-600 transition hover:text-forge">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy / Agency / Community */}
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <h4 className="font-mono text-[12px] font-bold uppercase tracking-[0.05em] text-obsidian">
                {column.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-[12px] leading-4 text-slate-600 transition hover:text-forge">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[12px] text-steel">{brand.copyright}</p>
          <div className="flex flex-wrap gap-6">
            {legal.map((item) => (
              <Link
                key={item}
                to="#"
                className="font-mono text-[12px] text-steel transition hover:text-forge"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
