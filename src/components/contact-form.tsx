import { useState } from "react"
import type { FormEvent } from "react"

const topics = [
  "Admissions // Enrollment",
  "Academy // Program guidance",
  "Agency // Talent & product build",
  "Community // Demo Day & alumni",
  "Partnerships & hiring",
  "Institutional / press",
]

type Status = "idle" | "sent" | "error"

const fieldClass =
  "w-full rounded-lg border border-line bg-white px-4 py-3 font-sans text-[14px] text-obsidian outline-none transition placeholder:text-steel/60 focus:border-forge"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)

    if (!name || !emailOk) {
      setMessage(
        !name ? "// Name is required" : "// Enter a valid email address so we can reply",
      )
      setStatus("error")
      return
    }

    // Front-end only: wire this to the admissions API or a form endpoint.
    setStatus("sent")
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-forge/40 bg-forge-soft p-8 text-center"
      >
        <p className="font-mono text-[11px] tracking-[0.2em] text-forge-deep uppercase">
          Transmission received
        </p>
        <p className="mt-3 text-[14px] leading-6 text-obsidian">
          An admissions engineer will reply within two working days. Check your inbox — including
          the folder you never look at.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 font-mono text-[10px] tracking-[0.16em] text-forge-deep uppercase underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 shadow-card md:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="kicker mb-2 block text-steel">
            Full name *
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="Ada Okonkwo" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="contact-email" className="kicker mb-2 block text-steel">
            Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@domain.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-topic" className="kicker mb-2 block text-steel">
          Topic
        </label>
        <select id="contact-topic" name="topic" defaultValue={topics[0]} className={`${fieldClass} appearance-none`}>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="kicker mb-2 block text-steel">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="What are you building, and what do you want to be able to build?"
          className={`${fieldClass} resize-y`}
        />
      </div>

      {status === "error" ? (
        <p role="alert" className="mt-4 font-mono text-[10px] tracking-[0.16em] text-red-600 uppercase">
          {message}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-forge px-6 text-[12px] font-semibold uppercase tracking-[0.12em] text-white transition duration-150 hover:bg-forge-deep active:scale-[0.98]"
        >
          Send message
        </button>
        <p className="font-mono text-[10px] tracking-[0.16em] text-steel uppercase">
          Response within 2 working days
        </p>
      </div>
    </form>
  )
}
