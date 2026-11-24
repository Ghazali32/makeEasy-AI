import Link from "next/link";
import { notFound } from "next/navigation";
import draft from "./draft.json";

export default function UpdatesPreview() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <section className="surface-stone py-20">
      <div className="max-w-3xl mx-auto px-6 space-y-6">
        <Link
          href="/updates"
          className="inline-block font-mono text-xs uppercase tracking-[0.14em] text-[#111111] hover:text-[#ff6320]"
        >
          ← Back to AI Updates
        </Link>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6320]">
          LOCAL PREVIEW · SAMPLE GUIDE
        </p>
        <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#111111]">
          {draft.title}
        </h1>
        <p className="text-lg font-medium text-[#333333]">{draft.summary}</p>
        <article className="text-base leading-relaxed text-[#2d2d2d]">
          <p>{draft.body}</p>
        </article>
        <a
          href={draft.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-mono text-xs text-[#ff6320] underline underline-offset-4"
        >
          Source: Read the original source ↗
        </a>
      </div>
    </section>
  );
}
