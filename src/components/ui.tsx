import { Link } from "react-router-dom"
import type { ComponentPropsWithoutRef, ReactNode } from "react"

/* -------------------------------------------------------------------------- */
/*  Buttons — Section 07 // Interactive, 4 variants.                          */
/*  Tactile active down-scaling (active:scale-[0.98]) + uppercase labels.     */
/* -------------------------------------------------------------------------- */

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg text-[12px] font-semibold uppercase tracking-[0.12em] transition duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"

const variants = {
  primary: "bg-forge text-white hover:bg-forge-deep shadow-[0_6px_18px_-10px_rgba(244,119,33,0.9)]",
  secondary: "bg-obsidian text-white hover:bg-obsidian-veil",
  quiet: "bg-white text-obsidian border border-line hover:border-obsidian/25 hover:bg-surface",
  ghost: "text-forge hover:text-forge-deep",
} as const

const sizes = {
  sm: "h-9 px-4",
  md: "h-11 px-6",
  lg: "h-12 px-7",
} as const

type ButtonVariant = keyof typeof variants
type ButtonSize = keyof typeof sizes

type CommonProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function ButtonLink({
  href,
  to,
  variant = "primary",
  size = "md",
  className = "",
  external,
  children,
  ...rest
}: CommonProps & { href?: string; to?: string; external?: boolean } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href" | "children" | "className"
  >) {
  const classes = `${buttonBase} ${variants[variant]} ${sizes[size]} ${className}`
  const destination = to ?? href ?? "/"

  if (external || /^https?:\/\//.test(destination)) {
    return (
      <a href={destination} className={classes} target="_blank" rel="noreferrer noopener" {...rest}>
        {children}
      </a>
    )
  }

  return (
    <Link to={destination} className={classes} {...(rest as object)}>
      {children}
    </Link>
  )
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}: CommonProps & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">) {
  return (
    <button className={`${buttonBase} ${variants[variant]} ${sizes[size]} ${className}`} {...rest}>
      {children}
    </button>
  )
}

/* -------------------------------------------------------------------------- */
/*  Typographic primitives                                                    */
/* -------------------------------------------------------------------------- */

export function Kicker({
  children,
  className = "",
  tone = "forge",
}: {
  children: ReactNode
  className?: string
  tone?: "forge" | "steel" | "white"
}) {
  const colour = tone === "forge" ? "text-forge" : tone === "white" ? "text-white/70" : "text-steel"
  return <p className={`kicker ${colour} ${className}`}>{children}</p>
}

export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-line bg-white px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-steel uppercase ${className}`}
    >
      {children}
    </span>
  )
}

export function ForgeBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-forge/25 bg-forge-soft px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-forge-deep uppercase ${className}`}
    >
      {children}
    </span>
  )
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`h-3.5 w-3.5 ${className}`}>
      <path d="M3 8h9m0 0-3.5-3.5M12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  )
}

/* -------------------------------------------------------------------------- */
/*  Section scaffolding                                                       */
/* -------------------------------------------------------------------------- */

export function SectionHead({
  index,
  label,
  title,
  lede,
  tone = "light",
  ghost,
  align = "left",
}: {
  index: string
  label: string
  title: ReactNode
  lede?: ReactNode
  tone?: "light" | "dark"
  ghost?: string
  align?: "left" | "center"
}) {
  const isDark = tone === "dark"
  return (
    <div className={`relative ${align === "center" ? "text-center" : ""}`}>
      {ghost ? (
        <span
          aria-hidden="true"
          className={`ghost absolute -top-6 left-0 hidden w-full overflow-hidden text-[clamp(3rem,9vw,7rem)] whitespace-nowrap md:block ${
            isDark ? "ghost--dark" : "ghost--light"
          }`}
        >
          {ghost}
        </span>
      ) : null}
      <div className="relative">
        <Kicker tone="forge">
          {index} // {label}
        </Kicker>
        <h2
          className={`mt-4 max-w-3xl font-display text-[clamp(1.75rem,3.6vw,2.6rem)] leading-[1.1] font-bold tracking-[-0.015em] text-balance ${
            isDark ? "text-white" : "text-obsidian"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {title}
        </h2>
        {lede ? (
          <p
            className={`mt-4 max-w-2xl text-[15px] leading-7 text-pretty ${
              isDark ? "text-white/65" : "text-steel"
            } ${align === "center" ? "mx-auto" : ""}`}
          >
            {lede}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export function Rule({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div
      className={`h-px w-full ${tone === "dark" ? "bg-white/10" : "bg-line"} ${className}`}
      role="presentation"
    />
  )
}

export function MetaRow({ items, tone = "light" }: { items: string[]; tone?: "light" | "dark" }) {
  return (
    <ul
      className={`flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] tracking-[0.18em] uppercase ${
        tone === "dark" ? "text-white/45" : "text-steel"
      }`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2">
          <span className="text-forge">//</span>
          {item}
        </li>
      ))}
    </ul>
  )
}
