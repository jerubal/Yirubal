import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Terminal,
  XCircle,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { RedStar, SiteFooter, StatusBadge } from "@/components/icons";
import { WafJournal } from "@/components/waf-journal";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.shortTitle,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  if (projectIndex === -1) notFound();

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  return (
    <div className="min-h-screen overflow-x-clip bg-bg text-fg">
      <header className="border-b border-line bg-bg">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 px-5 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-semibold tracking-[0.14em] text-brand-text uppercase transition-colors hover:text-fg sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All projects</span>
          </Link>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold tracking-[0.12em] text-fg uppercase transition-colors hover:text-brand-text sm:text-sm"
          >
            <span>{PROFILE.alias}</span>
            <RedStar className="h-3.5 w-3.5 text-brand" />
          </Link>
        </div>
      </header>

      <article>
        {/* Header band */}
        <section className="border-b border-line bg-panel/45">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:items-end lg:gap-12 lg:px-8 lg:py-16">
            <div className="min-w-0 space-y-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-2xl leading-none text-brand tabular-nums">
                  {project.number}
                </span>
                <StatusBadge status={project.status} />
                <span className="text-xs font-medium tracking-[0.12em] text-fg-muted uppercase">
                  {project.category}
                </span>
              </div>

              <h1 className="font-display text-4xl leading-[0.95] tracking-wide text-fg uppercase sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-fg-muted">
                {project.summary}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.links.map((link) =>
                  link.href ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-fg uppercase transition-opacity hover:opacity-90"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      key={link.label}
                      className="inline-flex items-center gap-2 border border-warn-line bg-warn-bg px-4 py-2 text-xs font-semibold tracking-[0.12em] text-warn uppercase"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{link.label}</span>
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Metadata panel */}
            <aside className="min-w-0 border border-line bg-bg lg:col-span-4">
              <dl className="divide-y divide-line">
                <div className="px-5 py-3.5">
                  <dt className="text-xs font-semibold tracking-[0.16em] text-brand-text uppercase">
                    Role
                  </dt>
                  <dd className="mt-1 text-base text-fg">{project.role}</dd>
                </div>
                <div className="px-5 py-3.5">
                  <dt className="text-xs font-semibold tracking-[0.16em] text-brand-text uppercase">
                    Timeframe
                  </dt>
                  <dd className="mt-1 text-base text-fg">
                    {project.timeframe}
                  </dd>
                </div>
                <div className="px-5 py-3.5">
                  <dt className="text-xs font-semibold tracking-[0.16em] text-brand-text uppercase">
                    Stack
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line bg-panel px-2.5 py-1 text-xs font-medium tracking-[0.06em] text-fg uppercase"
                      >
                        {tech}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* Body */}
        <div className="mx-auto max-w-[1200px] space-y-14 px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
          {/* Fast-scan TL;DR */}
          <section aria-label="Case study summary" className="border border-line bg-panel">
            <dl className="grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="space-y-1.5 p-6">
                <dt className="text-xs font-semibold tracking-[0.18em] text-warn uppercase">
                  Problem
                </dt>
                <dd className="text-base leading-relaxed text-fg">
                  {project.caseStudy.tldr.problem}
                </dd>
              </div>
              <div className="space-y-1.5 p-6">
                <dt className="text-xs font-semibold tracking-[0.18em] text-fg-muted uppercase">
                  My role
                </dt>
                <dd className="text-base leading-relaxed text-fg">
                  {project.caseStudy.tldr.role}
                </dd>
              </div>
              <div className="space-y-1.5 p-6">
                <dt className="text-xs font-semibold tracking-[0.18em] text-ok uppercase">
                  Result
                </dt>
                <dd className="text-base leading-relaxed text-fg">
                  {project.caseStudy.tldr.result}
                </dd>
              </div>
            </dl>
          </section>

          {/* Before & After */}
          {project.caseStudy.beforeAfter ? (
            <section aria-labelledby="before-after-heading" className="space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                  Before &amp; After
                </p>
                <h2
                  id="before-after-heading"
                  className="mt-1 font-display text-3xl tracking-wide text-fg uppercase"
                >
                  What changed
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-4 border border-block-line bg-block-bg/60 p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl tracking-wide text-fg uppercase">
                    <XCircle
                      className="h-5 w-5 shrink-0 text-brand-text"
                      aria-hidden="true"
                    />
                    <span>{project.caseStudy.beforeAfter.beforeTitle}</span>
                  </h3>
                  <ol className="space-y-2.5 text-base leading-relaxed text-fg-muted">
                    {project.caseStudy.beforeAfter.before.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="shrink-0 font-display text-lg leading-tight text-brand-text tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-4 border border-ok-line bg-ok-bg/60 p-6">
                  <h3 className="flex items-center gap-2 font-display text-xl tracking-wide text-fg uppercase">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-ok"
                      aria-hidden="true"
                    />
                    <span>{project.caseStudy.beforeAfter.afterTitle}</span>
                  </h3>
                  <ol className="space-y-2.5 text-base leading-relaxed text-fg">
                    {project.caseStudy.beforeAfter.after.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="shrink-0 font-display text-lg leading-tight text-ok tabular-nums">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          ) : null}

          {/* Verified CLI preview */}
          {project.caseStudy.cliPreview ? (
            <section aria-labelledby="cli-preview-heading" className="space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                  Verified Output
                </p>
                <h2
                  id="cli-preview-heading"
                  className="mt-1 font-display text-3xl tracking-wide text-fg uppercase"
                >
                  Real CLI session
                </h2>
                <p className="mt-1 text-base text-fg-muted">
                  {project.caseStudy.cliPreview.caption}
                </p>
              </div>
              <div className="overflow-hidden border border-line bg-panel">
                <div className="flex items-center gap-2 border-b border-line bg-bg px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase">
                  <Terminal
                    className="h-3.5 w-3.5 text-brand-text"
                    aria-hidden="true"
                  />
                  <span>netstitch-cli · verified output</span>
                </div>
                <div className="space-y-4 overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-sm">
                  {project.caseStudy.cliPreview.lines.map((entry, idx) => (
                    <div key={idx} className="space-y-1">
                      {entry.prompt ? (
                        <p className="text-fg">
                          <span className="text-brand-text">$ </span>
                          <span className="break-all">{entry.prompt}</span>
                        </p>
                      ) : null}
                      <p className="break-all text-fg-muted">{entry.output}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          {/* Architecture diagram */}
          {project.caseStudy.architecture ? (
            <section aria-labelledby="architecture-heading" className="space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                  Architecture
                </p>
                <h2
                  id="architecture-heading"
                  className="mt-1 font-display text-3xl tracking-wide text-fg uppercase"
                >
                  System topology
                </h2>
              </div>
              <ArchitectureDiagram
                caption={project.caseStudy.architecture.caption}
                nodes={project.caseStudy.architecture.nodes}
                edges={project.caseStudy.architecture.edges}
              />
            </section>
          ) : null}

          {/* Overview */}
          <section aria-labelledby="overview-heading" className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
              01 · Overview
            </p>
            <h2
              id="overview-heading"
              className="font-display text-3xl tracking-wide text-fg uppercase"
            >
              Context &amp; purpose
            </h2>
            <p className="text-base leading-relaxed text-fg-muted">
              {project.caseStudy.overview}
            </p>
          </section>

          {/* Challenge & Approach */}
          <div className="grid gap-6 lg:grid-cols-12">
            <section
              aria-labelledby="challenge-heading"
              className="border border-line bg-panel p-6 lg:col-span-5"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-warn uppercase">
                02 · Challenge
              </p>
              <h2
                id="challenge-heading"
                className="mt-2 font-display text-2xl tracking-wide text-fg uppercase"
              >
                Core constraint
              </h2>
              <p className="mt-3 text-base leading-relaxed text-fg-muted">
                {project.caseStudy.challenge}
              </p>
            </section>

            <section
              aria-labelledby="approach-heading"
              className="border border-line bg-panel p-6 lg:col-span-7"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                03 · Approach
              </p>
              <h2
                id="approach-heading"
                className="mt-2 font-display text-2xl tracking-wide text-fg uppercase"
              >
                How it was built
              </h2>
              <ol className="mt-4 space-y-3 text-base leading-relaxed text-fg-muted">
                {project.caseStudy.approach.map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="shrink-0 font-display text-lg leading-tight text-brand-text tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Outcome */}
          <section aria-labelledby="outcome-heading" className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
              04 · Outcome
            </p>
            <h2
              id="outcome-heading"
              className="font-display text-3xl tracking-wide text-fg uppercase"
            >
              Current state
            </h2>
            <p className="text-base leading-relaxed text-fg-muted">
              {project.caseStudy.outcome}
            </p>
            {project.links.some((link) => link.note) ? (
              <div className="space-y-1.5 pt-2">
                {project.links
                  .filter((link) => link.note)
                  .map((link) => (
                    <p key={link.label} className="text-xs text-fg-muted">
                      Note: {link.note}
                    </p>
                  ))}
              </div>
            ) : null}
          </section>

          {/* Field Notes */}
          {project.caseStudy.fieldNotes.length > 0 ? (
            <section aria-labelledby="field-notes-heading" className="space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                  05 · Field Notes
                </p>
                <h2
                  id="field-notes-heading"
                  className="mt-1 font-display text-3xl tracking-wide text-fg uppercase"
                >
                  Engineering trade-offs &amp; lessons
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {project.caseStudy.fieldNotes.map((note) => (
                  <div
                    key={note.id}
                    className="space-y-2.5 border border-line bg-panel p-6"
                  >
                    <h3 className="font-display text-xl tracking-wide text-fg uppercase">
                      {note.title}
                    </h3>
                    <p className="text-base leading-relaxed text-fg-muted">
                      {note.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Build Journal specifically on Layer 7 WAF */}
          {project.slug === "layer-7-waf" ? <WafJournal /> : null}

          {/* Prev / Next pagination */}
          <nav
            aria-label="Case study pagination"
            className="grid gap-4 border-t border-line pt-10 sm:grid-cols-2"
          >
            <Link
              href={prevProject ? `/projects/${prevProject.slug}` : "/projects"}
              className="group flex flex-col gap-1 border border-line bg-panel p-5 transition-colors hover:border-brand-text"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase group-hover:text-brand-text">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {prevProject ? `Previous · ${prevProject.number}` : "Index"}
                </span>
              </span>
              <span className="font-display text-2xl tracking-wide text-fg uppercase">
                {prevProject ? prevProject.shortTitle : "All Projects"}
              </span>
            </Link>

            <Link
              href={nextProject ? `/projects/${nextProject.slug}` : "/projects"}
              className="group flex flex-col gap-1 border border-line bg-panel p-5 text-left transition-colors hover:border-brand-text sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase group-hover:text-brand-text">
                <span>
                  {nextProject ? `Next · ${nextProject.number}` : "Back to"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="font-display text-2xl tracking-wide text-fg uppercase">
                {nextProject ? nextProject.shortTitle : "All Projects"}
              </span>
            </Link>
          </nav>
        </div>
      </article>

      <SiteFooter />
    </div>
  );
}
