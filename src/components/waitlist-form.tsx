import { useState } from "react"
import type { FormEvent } from "react"

type Status = "idle" | "sent" | "error"

export function WaitlistForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = email.trim()
    const looksValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
    if (!looksValid) {
      setStatus("error")
      return
    }
    // Front-end only: no endpoint wired yet. Swap this for the admissions API.
    setStatus("sent")
  }

  const dark = tone === "dark"

  if (status === "sent") {
    return (
      <div
        role="status"
        className={`rounded-lg border px-4 py-3 font-mono text-[11px] tracking-[0.16em] uppercase ${
          dark ? "border-forge/40 bg-forge/10 text-forge" : "border-forge/40 bg-forge-soft text-forge-deep"
        }`}
      >
        <span aria-hidden="true">✓ </span>
        Registered — {email.trim()} // we will confirm cohort 01 details by email
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="developer@tekforge.org"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (status === "error") setStatus("idle")
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "waitlist-error" : undefined}
          className={`h-11 w-full flex-1 rounded-lg border px-4 font-sans text-[14px] outline-none transition placeholder:font-mono placeholder:text-[12px] placeholder:tracking-[0.06em] focus:border-forge ${
            dark
              ? "border-white/15 bg-white/5 text-white placeholder:text-white/35"
              : "border-line bg-white text-obsidian placeholder:text-steel/70"
          } ${status === "error" ? "border-red-400" : ""}`}
        />
        <button
          type="submit"
          className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-forge px-6 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition duration-150 hover:bg-forge-deep active:scale-[0.98]"
        >
          Join Waitlist
        </button>
      </div>
      {status === "error" ? (
        <p
          id="waitlist-error"
          role="alert"
          className={`mt-2 font-mono text-[10px] tracking-[0.16em] uppercase ${
            dark ? "text-red-300" : "text-red-600"
          }`}
        >
          ! Enter a valid email address
        </p>
      ) : (
        <p
          className={`mt-2 font-mono text-[10px] tracking-[0.16em] uppercase ${
            dark ? "text-white/35" : "text-steel"
          }`}
        >
          No spam. Cohort drops only.
        </p>
      )}
    </form>
  )
}
