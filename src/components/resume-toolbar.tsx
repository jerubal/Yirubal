"use client";

import Link from "next/link";
import { ArrowLeft, FileDown, Printer } from "lucide-react";
import { getRecruiterBrief, PROFILE } from "@/data/profile";
import { CopyButton } from "@/components/copy-button";

export function ResumeToolbar() {
  return (
    <div className="mx-auto mb-6 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3 print:hidden">
      <Link
        href="/"
        className="inline-flex items-center gap-2 border border-line bg-panel px-3.5 py-2 text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase transition-colors hover:border-brand-text hover:text-fg"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to portfolio</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <CopyButton
          value={getRecruiterBrief()}
          label="Copy brief"
          copiedLabel="Brief copied"
          className="py-2"
        />

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 border border-line bg-panel px-3.5 py-2 text-xs font-semibold tracking-[0.12em] text-fg uppercase transition-colors hover:border-brand-text hover:text-brand-text"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>

        <a
          href={PROFILE.resumePath}
          download="Gedion-Aschalew-CV.pdf"
          className="inline-flex items-center gap-2 bg-brand px-4 py-2 text-xs font-semibold tracking-[0.12em] text-fg uppercase transition-opacity hover:opacity-90"
        >
          <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}
