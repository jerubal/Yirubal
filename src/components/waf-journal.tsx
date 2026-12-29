import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WAF_BUILD_JOURNAL, type BuildJournalEntry } from "@/data/profile";

const STATUS_STYLE: Record<BuildJournalEntry["status"], string> = {
  Active: "border-ok-line bg-ok-bg text-ok",
  "Design Note": "border-warn-line bg-warn-bg text-warn",
  Planned: "border-line bg-bg text-fg-muted",
};

export function WafJournal({ showCta = false }: { showCta?: boolean }) {
  return (
    <div id="build-journal" className="scroll-mt-20 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
            WAF Build Journal
          </p>
          <h3 className="font-display text-2xl tracking-wide text-fg uppercase sm:text-3xl">
            What broke, what I fixed, what I learned
          </h3>
          <p className="text-base text-fg-muted">
            Honest design notes from the in-progress capstone — no invented
            benchmark numbers.
          </p>
        </div>

        {showCta ? (
          <Link
            href="/projects/layer-7-waf#build-journal"
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.16em] text-brand-text uppercase transition-opacity hover:opacity-85 sm:text-sm"
          >
            <span>Open WAF case study</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {WAF_BUILD_JOURNAL.map((entry) => (
          <article
            key={entry.id}
            className="flex h-full min-w-0 flex-col gap-4 border border-line bg-panel p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase">
                {entry.index} · {entry.tag}
              </span>
              <span
                className={`border px-2.5 py-0.5 text-xs font-medium tracking-[0.08em] uppercase ${STATUS_STYLE[entry.status]}`}
              >
                {entry.status}
              </span>
            </div>

            <h4 className="font-display text-xl leading-tight tracking-wide text-fg uppercase">
              {entry.title}
            </h4>

            <dl className="space-y-3 text-base leading-relaxed">
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-brand-text uppercase">
                  Problem / tension
                </dt>
                <dd className="mt-1 text-fg-muted">{entry.broke}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-warn uppercase">
                  Fix / decision
                </dt>
                <dd className="mt-1 text-fg-muted">{entry.fixed}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.14em] text-ok uppercase">
                  Takeaway
                </dt>
                <dd className="mt-1 text-fg">{entry.learned}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
