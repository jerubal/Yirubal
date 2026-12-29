import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { AllProjectsView } from "@/components/all-projects-view";
import { RedStar, SiteFooter } from "@/components/icons";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "Every build, case study, and repository across security, web, and mobile by Gedion Aschalew (Yirubal).",
  alternates: { canonical: "/projects" },
};

export default function ProjectsArchivePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-bg text-fg">
      <header className="border-b border-line bg-bg">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 px-5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold tracking-[0.14em] text-brand-text uppercase transition-colors hover:text-fg sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <Link
            href="/#contact"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-fg uppercase transition-colors hover:text-brand-text sm:text-sm"
          >
            <span>{PROFILE.topBarRight}</span>
            <RedStar className="h-3.5 w-3.5 text-brand" />
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-5 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-12 border-b border-line pb-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
            Complete Archive · {PROJECTS.length} Builds
          </p>
          <h1 className="mt-2 font-display text-5xl leading-[0.94] tracking-wide text-fg uppercase sm:text-6xl">
            All Projects
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-muted">
            Every build, case study, and repository across security, web, and
            mobile — with honest status labels and direct links to public source
            code.
          </p>
        </div>

        <AllProjectsView />
      </main>

      <SiteFooter />
    </div>
  );
}
