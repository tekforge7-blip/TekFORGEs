import type { SVGProps } from "react"

/**
 * TEKFORGE geometric mark — the interlocking TF ligature described in
 * "Section 03 // Geometric Mark". Angular cuts encode velocity and
 * structural balance; never distort the ratio.
 */
export function ForgeMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 40 44"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      {/* T — crossbar with a 45° terminal */}
      <path d="M2 2h34l-5 8H2z" />
      {/* T — stem */}
      <path d="M13 10h8v32h-8z" />
      {/* F — upper arm */}
      <path d="M21 10h13l-5 8h-8z" />
      {/* F — mid arm */}
      <path d="M21 22h11l-5 8h-6z" />
    </svg>
  )
}

type LogoProps = {
  /** `light` sits on light surfaces, `dark` on obsidian field. */
  tone?: "light" | "dark"
  showTagline?: boolean
  className?: string
  markClassName?: string
}

export function Logo({ tone = "light", showTagline = false, className, markClassName }: LogoProps) {
  const tek = tone === "dark" ? "text-white" : "text-obsidian"

  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <ForgeMark className={`h-8 w-auto text-forge ${markClassName ?? ""}`} />
      <span className="flex flex-col justify-center">
        <span className="font-display text-[22px] leading-none font-extrabold tracking-[-0.02em]">
          <span className={tek}>TEK</span>
          <span className="text-forge">FORGE</span>
        </span>
        {showTagline ? (
          <span className="kicker mt-1.5 text-steel">FORGE SKILLS. SHAPE FUTURES.</span>
        ) : null}
      </span>
    </span>
  )
}
