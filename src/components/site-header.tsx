import { Link, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import { Logo } from "@/components/logo"
import { navigation } from "@/lib/content"

export function SiteHeader() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = original
    }
  }, [open])

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="border-b border-line bg-surface">
        <div className="shell flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-2 text-center sm:py-2.5">
          <span className="rounded-full bg-forge px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-white">
            Enrollment Open
          </span>
          <p className="hidden text-[12px] font-semibold text-slate-700 sm:block">
            Admissions currently active for Software Engineering, Applied AI, and Data Architecture
            cohorts.
          </p>
          <p className="text-[12px] font-semibold text-slate-700 sm:hidden">
            Admissions active for new cohorts.
          </p>
          <Link
            to="/academy"
            className="pl-1 text-[12px] font-bold text-forge underline underline-offset-2 hover:text-forge-deep"
          >
            <span className="hidden sm:inline">Explore Academic Divisions →</span>
            <span className="sm:hidden">Explore →</span>
          </Link>
        </div>
      </div>

      {/* Floating pill navigation */}
      <div className="shell pt-2 pb-2">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-4 rounded-full border border-[#24272b] bg-ink px-5 py-3 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
        >
          <Link to="/" aria-label="TEKFORGE — home" className="shrink-0">
            <Logo tone="dark" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[12px] font-bold uppercase tracking-[0.06em] transition-colors ${
                    active ? "text-white" : "text-[#a1a1aa] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/academy"
              className="hidden rounded-full bg-forge px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_10px_15px_-3px_rgba(255,59,0,0.35)] transition hover:bg-forge-deep sm:inline-flex"
            >
              Program Finder
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
                {open ? (
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                ) : (
                  <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile panel */}
      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-ink lg:hidden">
          <div className="shell flex flex-col gap-1 py-4">
            {navigation.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-4 py-3 text-[13px] font-bold uppercase tracking-[0.08em] transition ${
                    active ? "bg-white/10 text-white" : "text-[#a1a1aa] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link
              to="/academy"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-forge px-5 py-3 text-[13px] font-extrabold uppercase tracking-[0.06em] text-white"
            >
              Program Finder
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  )
}
