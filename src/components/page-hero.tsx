import type { ReactNode } from "react"
import { Kicker, MetaRow } from "@/components/ui"

/**
 * Interior page header — same dark-observer treatment as the home hero,
 * at a compressed scale.
 */
export function PageHero({
  index,
  label,
  title,
  lede,
  meta,
  ghost,
  children,
}: {
  index: string
  label: string
  title: ReactNode
  lede?: ReactNode
  meta?: string[]
  ghost?: string
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-obsidian text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-forge/15 blur-[110px]"
      />

      <div className="shell relative py-16 md:py-20">
        {ghost ? (
          <span
            aria-hidden="true"
            className="ghost ghost--dark absolute top-6 left-5 hidden text-[clamp(3rem,9vw,7rem)] md:block"
          >
            {ghost}
          </span>
        ) : null}

        <div className="relative max-w-3xl">
          <Kicker>
            {index} // {label}
          </Kicker>
          <h1 className="mt-4 font-display text-[clamp(2rem,5.4vw,3.6rem)] leading-[1.02] font-extrabold tracking-[-0.03em] uppercase text-balance">
            {title}
          </h1>
          {lede ? (
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-white/65 text-pretty md:text-base">
              {lede}
            </p>
          ) : null}
          {meta?.length ? (
            <div className="mt-7">
              <MetaRow tone="dark" items={meta} />
            </div>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </div>
    </section>
  )
}
