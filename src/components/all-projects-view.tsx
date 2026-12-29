"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { PROJECTS, type ProjectStatus } from "@/data/profile";
import { StatusBadge } from "@/components/icons";

type FilterValue = "All" | ProjectStatus;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "All", label: `All (${PROJECTS.length})` },
  {
    value: "Released",
    label: `Released (${PROJECTS.filter((p) => p.status === "Released").length})`,
  },
  {
    value: "In progress",
    label: `In progress (${PROJECTS.filter((p) => p.status === "In progress").length})`,
  },
  {
    value: "Private",
    label: `Private (${PROJECTS.filter((p) => p.status === "Private").length})`,
  },
];

export function AllProjectsView() {
  const [filter, setFilter] = useState<FilterValue>("All");
  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.status === filter);

  return (
    <div className="space-y-8">
      <div
        role="group"
        aria-label="Filter projects by status"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((item) => {
          const active = filter === item.value;
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              aria-pressed={active}
              className={`border px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                active
                  ? "border-brand bg-brand text-fg"
                  : "border-line bg-panel text-fg-muted hover:border-brand-text hover:text-fg"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => {
          const primaryLink = project.links.find((l) => l.href);
          return (
            <article
              key={project.slug}
              className="group flex h-full min-w-0 flex-col justify-between border border-line bg-panel p-6 transition-colors hover:border-brand-text"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display text-4xl leading-none text-brand tabular-nums">
                    {project.number}
                  </span>
                  <StatusBadge status={project.status} />
                </div>

                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-fg-muted uppercase">
                    {project.category}
                  </p>
                  <h2 className="mt-1 font-display text-2xl leading-tight tracking-wide text-fg uppercase">
                    {project.shortTitle}
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-fg-muted">
                    {project.cardSummary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((tech) => (
                    <li
                      key={tech}
                      className="border border-line bg-bg px-2.5 py-1 text-xs font-medium tracking-[0.06em] text-fg uppercase"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brand-text uppercase transition-colors hover:text-fg"
                >
                  <span>View case study</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                {primaryLink?.href ? (
                  <a
                    href={primaryLink.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.12em] text-fg-muted uppercase transition-colors hover:text-fg"
                  >
                    <span>View code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium tracking-[0.1em] text-fg-muted uppercase">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>Not public yet</span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
