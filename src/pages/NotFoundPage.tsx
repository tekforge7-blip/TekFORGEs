import { Seo } from "@/components/seo"
import { Link } from "react-router-dom"

export default function NotFoundPage() {
  return (
    <section className="bg-obsidian py-24 text-white md:py-32">
      <Seo title="404 — TEKFORGE" robots="noindex" />
      <div className="shell max-w-2xl">
        <p className="font-mono text-[12px] font-bold uppercase tracking-[0.24em] text-forge">
          Error // 404
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.98] font-extrabold tracking-[-0.03em] uppercase">
          Spec not
          <br />
          found.
        </h1>
        <p className="mt-5 max-w-md text-[15px] leading-7 text-white/60">
          This route was never provisioned, or it has been retired. Nothing here passed review.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forge px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-forge-deep"
          >
            Return to overview
          </Link>
          <Link
            to="/academy"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white/10"
          >
            Browse programs
          </Link>
        </div>
      </div>
    </section>
  )
}
