"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Download,
  FolderGit2,
  Mail,
  MapPin,
  PenTool,
  Send,
  ShieldCheck,
  Terminal,
  User,
} from "lucide-react";
import {
  ABOUT_CONTENT,
  ARCHIVE_PROJECTS,
  EDUCATION,
  EXPERIENCE_ITEMS,
  getRecruiterBrief,
  HERO_STATS,
  PROFILE,
  PROJECTS,
  PROOF_ITEMS,
  SELECTED_PROJECTS,
  SKILL_GROUPS,
  WORK_PROCESS,
  type EditorialProject,
  type ExperienceItem,
} from "@/data/profile";
import {
  GitHubIcon,
  LinkedInIcon,
  RedStar,
  SiteFooter,
  StatusBadge,
} from "@/components/icons";
import { CommandMenuTrigger } from "@/components/command-menu";
import { CopyButton } from "@/components/copy-button";
import { LiveClock } from "@/components/live-clock";
import { WafJournal } from "@/components/waf-journal";
import { WafSimulator } from "@/components/waf-simulator";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ProcessIcon({ name }: { name: (typeof WORK_PROCESS)[number]["icon"] }) {
  switch (name) {
    case "compass":
      return <Compass className="h-4 w-4" aria-hidden="true" />;
    case "pen":
      return <PenTool className="h-4 w-4" aria-hidden="true" />;
    case "code":
      return <Code2 className="h-4 w-4" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-4 w-4" aria-hidden="true" />;
    case "send":
      return <Send className="h-4 w-4" aria-hidden="true" />;
  }
}

function ProofIcon({ name }: { name: (typeof PROOF_ITEMS)[number]["icon"] }) {
  switch (name) {
    case "shield":
      return <ShieldCheck className="h-4 w-4" aria-hidden="true" />;
    case "terminal":
      return <Terminal className="h-4 w-4" aria-hidden="true" />;
    case "check":
      return <CheckCircle2 className="h-4 w-4" aria-hidden="true" />;
    case "folder":
      return <FolderGit2 className="h-4 w-4" aria-hidden="true" />;
  }
}

const EXP_TYPE_STYLE: Record<
  ExperienceItem["type"],
  { badge: string; dot: string }
> = {
  Experience: {
    badge: "border-block-line bg-block-bg text-brand-text",
    dot: "bg-brand",
  },
  Community: {
    badge: "border-warn-line bg-warn-bg text-warn",
    dot: "bg-warn",
  },
  Education: {
    badge: "border-line bg-panel text-fg",
    dot: "bg-fg-muted",
  },
};

function FeaturedProjectCard({ project }: { project: EditorialProject }) {
  const [imgState, setImgState] = useState<"loading" | "ready" | "missing">(
    "loading"
  );

  return (
    <Link
      href={`/projects/${project.slug}`}
      aria-label={`${project.title} — View case study`}
      className="group block h-full focus-visible:outline-2 focus-visible:outline-brand-text"
    >
      <article className="flex h-full flex-col justify-between">
        {/* Visual / Screenshot slot (zooms smoothly on hover) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-panel">
          {imgState !== "missing" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.imageSrc}
              alt={`${project.shortTitle} screenshot`}
              onLoad={() => setImgState("ready")}
              onError={() => setImgState("missing")}
              className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                imgState === "ready" ? "opacity-100" : "opacity-0"
              }`}
            />
          ) : null}

          {imgState !== "ready" ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[linear-gradient(135deg,#181414_0%,#110E0E_100%)] p-5 text-center transition-transform duration-500 ease-out group-hover:scale-105">
              <span className="border border-line px-2.5 py-1 text-xs font-medium tracking-[0.18em] text-brand-text uppercase">
                Screenshot Placeholder
              </span>
              <span className="font-display text-2xl tracking-wide text-fg uppercase">
                {project.shortTitle}
              </span>
              <span className="text-xs text-fg-muted">
                Add {project.imagePlaceholderLabel}
              </span>
            </div>
          ) : null}

          <StatusBadge
            status={project.status}
            className="absolute top-3 right-3 bg-bg/95"
          />
        </div>

        {/* Caption row: red number, name, summary/type, arrow */}
        <div className="flex flex-1 items-start justify-between gap-4 border-b border-line pt-4 pb-4">
          <div className="flex min-w-0 items-start gap-3.5">
            <span className="font-display text-4xl leading-none tracking-tight text-brand tabular-nums">
              {project.number}
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-xl leading-tight tracking-wide text-fg uppercase">
                {project.shortTitle}
              </h3>
              <p className="mt-1 text-base leading-snug text-fg-muted">
                {project.cardSummary}
              </p>
              <p className="mt-2.5 text-xs font-semibold tracking-[0.14em] text-brand-text uppercase">
                View case study
              </p>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="mt-1 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-text"
          >
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>
      </article>
    </Link>
  );
}

export function EditorialPortfolio() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const heroRef = useRef<HTMLElement>(null);
  const [portraitState, setPortraitState] = useState<
    "loading" | "ready" | "missing"
  >("loading");
  const recruiterBrief = getRecruiterBrief();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 34]);

  const rise = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: EASE_OUT },
        };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-bg text-fg">
        {/* 1. TOP BAR */}
        <header className="border-b border-line bg-bg">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 px-5 sm:gap-4 sm:px-6 lg:px-8">
            <span className="whitespace-nowrap text-xs font-semibold tracking-[0.1em] text-brand-text uppercase sm:text-sm sm:tracking-[0.2em]">
              {PROFILE.topBarLeft}
            </span>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 lg:flex"
            >
              {[
                { label: "Projects", href: "#projects" },
                { label: "About", href: "#about" },
                { label: "Experience", href: "#experience" },
                { label: "WAF Lab", href: "#waf-lab" },
                { label: "CV", href: "/resume" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xs font-semibold tracking-[0.16em] text-fg-muted uppercase transition-colors hover:text-fg"
                >
                  {item.label}
                </a>
              ))}
              <CommandMenuTrigger />
            </nav>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-semibold tracking-[0.1em] text-fg uppercase transition-colors hover:text-brand-text sm:gap-2 sm:text-sm sm:tracking-[0.2em]"
            >
              <span>{PROFILE.topBarRight}</span>
              <RedStar className="h-3.5 w-3.5 shrink-0 text-brand" />
            </a>
          </div>
        </header>

        <main>
          {/* 2. HERO */}
          <section
            ref={heroRef}
            aria-label="Introduction"
            className="relative overflow-hidden border-b border-line"
          >
            <div className="mx-auto max-w-[1200px] px-5 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-8 lg:pb-0">
              <div className="relative">
                <p
                  aria-hidden="true"
                  className="portfolio-wordmark pointer-events-none select-none text-center font-display text-[clamp(4.25rem,20.5vw,16.75rem)] leading-[0.84] tracking-[0.015em] uppercase"
                >
                  PORTFOLIO
                </p>

                <div className="relative z-10 mt-6 grid grid-cols-1 gap-10 lg:-mt-[155px] lg:grid-cols-[minmax(0,1fr)_minmax(290px,390px)_minmax(0,0.68fr)] lg:items-end lg:gap-8">
                  {/* LEFT: Greeting, stacked name, role, intro, location, buttons */}
                  <div className="order-1 min-w-0 lg:pb-12">
                    <motion.p
                      {...rise(0.05)}
                      className="font-script text-4xl leading-none text-fg sm:text-5xl"
                    >
                      {PROFILE.greeting}
                    </motion.p>

                    <motion.h1
                      {...rise(0.12)}
                      className="mt-1 font-display text-[clamp(3.3rem,10vw,5.25rem)] leading-[0.88] tracking-[0.01em] text-fg uppercase"
                    >
                      <span className="block">{PROFILE.firstName}</span>
                      <span className="block">{PROFILE.lastName}</span>
                    </motion.h1>

                    <motion.p
                      {...rise(0.19)}
                      className="mt-4 text-sm font-semibold tracking-[0.12em] text-brand-text uppercase"
                    >
                      {PROFILE.role}
                    </motion.p>

                    <motion.p
                      {...rise(0.25)}
                      className="mt-4 max-w-md text-base leading-relaxed text-fg-muted"
                    >
                      {PROFILE.intro}
                    </motion.p>

                    <motion.p
                      {...rise(0.3)}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium tracking-[0.12em] text-fg uppercase"
                    >
                      <MapPin
                        className="h-4 w-4 shrink-0 text-brand-text"
                        aria-hidden="true"
                      />
                      <span>
                        {PROFILE.location} · {PROFILE.timezoneLabel}
                      </span>
                    </motion.p>

                    <motion.div
                      {...rise(0.36)}
                      className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
                    >
                      <a
                        href="#projects"
                        className="inline-flex items-center justify-center gap-2 bg-brand px-6 py-3 text-sm font-semibold tracking-[0.12em] text-fg uppercase transition-opacity hover:opacity-90"
                      >
                        <span>View projects</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href={PROFILE.resumePath}
                        download
                        className="inline-flex items-center justify-center gap-2 border border-line bg-panel px-6 py-3 text-sm font-semibold tracking-[0.12em] text-fg uppercase transition-colors hover:border-brand-text hover:text-brand-text"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download CV</span>
                      </a>
                      <Link
                        href="/resume"
                        className="inline-flex items-center justify-center gap-2 border border-line bg-bg px-5 py-3 text-sm font-semibold tracking-[0.12em] text-fg-muted uppercase transition-colors hover:border-brand-text hover:text-fg"
                      >
                        <span>View CV</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </motion.div>
                  </div>

                  {/* CENTER: Overlapping portrait */}
                  <motion.div
                    style={prefersReducedMotion ? undefined : { y: portraitY }}
                    className="order-2 relative mx-auto w-full max-w-[360px] lg:mx-0 lg:max-w-none"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden">
                      {portraitState !== "missing" ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={PROFILE.portraitSrc}
                          alt={`Portrait of ${PROFILE.displayName}`}
                          onLoad={() => setPortraitState("ready")}
                          onError={() => setPortraitState("missing")}
                          className={`absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-300 ${
                            portraitState === "ready"
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        />
                      ) : null}

                      {portraitState !== "ready" ? (
                        <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 border border-dashed border-line bg-[linear-gradient(to_bottom,rgba(21,18,18,0.88)_0%,rgba(13,11,11,0.96)_100%)] p-8 text-center">
                          <span className="flex h-20 w-20 items-center justify-center border border-line bg-bg text-brand-text">
                            <User
                              className="h-9 w-9 stroke-[1.4]"
                              aria-hidden="true"
                            />
                          </span>
                          <div className="space-y-1.5">
                            <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                              Portrait Placeholder
                            </p>
                            <p className="text-base text-fg-muted">
                              Add cut-out photo at{" "}
                              <span className="text-fg">
                                public/portrait.webp
                              </span>
                            </p>
                          </div>
                        </div>
                      ) : null}

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(to_top,#0D0B0B_0%,transparent_100%)]"
                      />
                    </div>
                  </motion.div>

                  {/* RIGHT: 3 Verified Highlights */}
                  <div className="order-3 grid grid-cols-1 gap-5 border-t border-line pt-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-7 lg:border-t-0 lg:pt-0 lg:pb-12">
                    {HERO_STATS.map((stat, idx) => (
                      <motion.div
                        key={stat.value}
                        {...rise(0.24 + idx * 0.08)}
                        className="flex items-baseline gap-4 lg:justify-end lg:text-right"
                      >
                        <div className="lg:order-2">
                          <p className="font-display text-4xl leading-none tracking-wide text-brand-text uppercase sm:text-5xl">
                            {stat.value}
                          </p>
                          <p className="mt-1 text-xs font-medium tracking-[0.16em] text-fg-muted uppercase">
                            {stat.label}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2B. PROOF STRIP */}
          <section
            aria-label="Key facts and verification links"
            className="border-b border-line bg-bg"
          >
            <div className="mx-auto max-w-[1200px] px-5 py-6 sm:px-6 lg:px-8">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {PROOF_ITEMS.map((item) => {
                  const inner = (
                    <>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-bg text-brand-text">
                        <ProofIcon name={item.icon} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1 font-display text-lg leading-tight tracking-wide text-fg uppercase">
                          <span>{item.label}</span>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-text"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="block text-xs text-fg-muted">
                          {item.detail}
                        </span>
                      </span>
                    </>
                  );

                  return (
                    <li key={item.label} className="min-w-0">
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center gap-3 border border-line bg-panel px-4 py-3.5 transition-colors hover:border-brand-text"
                        >
                          {inner}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="group flex items-center gap-3 border border-line bg-panel px-4 py-3.5 transition-colors hover:border-brand-text"
                        >
                          {inner}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* 3. SELECTED PROJECTS + FULL ARCHIVE INDEX */}
          <section
            id="projects"
            aria-labelledby="selected-projects-heading"
            className="scroll-mt-16 border-b border-line bg-panel/45"
          >
            <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                    Featured Work
                  </p>
                  <h2
                    id="selected-projects-heading"
                    className="mt-1 font-display text-3xl tracking-wide text-fg uppercase sm:text-4xl"
                  >
                    Selected Projects
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-fg-muted uppercase transition-colors hover:text-brand-text sm:text-sm"
                >
                  <span>View all {PROJECTS.length} projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-7">
                {SELECTED_PROJECTS.map((project) => (
                  <FeaturedProjectCard key={project.slug} project={project} />
                ))}
              </div>

              {/* Compact editorial rows for projects 04–09 */}
              <div className="mt-12 border-t border-line pt-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-[0.2em] text-fg-muted uppercase">
                    More Builds &amp; Case Studies (04–09)
                  </p>
                  <Link
                    href="/projects"
                    className="text-xs font-semibold tracking-[0.14em] text-brand-text uppercase transition-colors hover:text-fg"
                  >
                    Filter archive &rarr;
                  </Link>
                </div>

                <ul className="divide-y divide-line border-t border-b border-line">
                  {ARCHIVE_PROJECTS.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="group flex flex-col gap-3 py-4 transition-colors hover:bg-bg/50 sm:flex-row sm:items-center sm:justify-between sm:px-2"
                      >
                        <div className="flex min-w-0 items-baseline gap-4">
                          <span className="w-8 shrink-0 font-display text-2xl leading-none text-brand tabular-nums">
                            {project.number}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-display text-xl tracking-wide text-fg uppercase transition-colors group-hover:text-brand-text">
                              {project.shortTitle}
                            </h3>
                            <p className="text-sm text-fg-muted">
                              {project.category} · {project.type}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center justify-between gap-4 pl-12 sm:justify-end sm:pl-0">
                          <StatusBadge status={project.status} />
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-text"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 4. THREE COLUMNS: Education & Skills | Work Process | Quote Panel */}
          <section
            aria-label="Education, skills, work process, and philosophy"
            className="border-b border-line"
          >
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-line lg:grid-cols-[1.2fr_1.06fr_0.84fr] lg:divide-x lg:divide-y-0">
              {/* Column 1: Education & Categorized Skills (all 36 skills) */}
              <div className="px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                <h2 className="font-display text-3xl tracking-wide text-fg uppercase">
                  Education &amp; Skills
                </h2>

                <div className="mt-8 space-y-4">
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                    Education &amp; Roles
                  </p>
                  <ul className="space-y-4">
                    {EDUCATION.map((item) => (
                      <li
                        key={item.degree}
                        className="flex flex-col gap-1 border-b border-line/70 pb-3.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-fg">
                            {item.degree}
                          </h3>
                          <p className="text-sm text-fg-muted">
                            {item.institution}
                          </p>
                        </div>
                        <span className="shrink-0 text-xs font-medium tracking-[0.1em] text-brand-text uppercase">
                          {item.period}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 space-y-5">
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                    Core Stack &amp; Security Tooling
                  </p>
                  <div className="space-y-4">
                    {SKILL_GROUPS.map((group) => (
                      <div key={group.id} className="space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-xs font-semibold tracking-[0.14em] text-fg uppercase">
                            {group.title}
                          </h3>
                          <span className="text-xs text-fg-muted">
                            {group.code}
                          </span>
                        </div>
                        <ul className="flex flex-wrap gap-1.5">
                          {group.skills.map((skill) => (
                            <li
                              key={skill}
                              className="border border-line bg-panel px-2.5 py-1 text-xs font-medium tracking-[0.06em] text-fg uppercase transition-colors hover:border-brand-text"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 2: Work Process */}
              <div className="px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                <h2 className="font-display text-3xl tracking-wide text-fg uppercase">
                  Work Process
                </h2>

                <ol className="relative mt-8 space-y-6">
                  <span
                    aria-hidden="true"
                    className="absolute top-5 bottom-5 left-[4rem] w-px -translate-x-1/2 bg-line"
                  />

                  {WORK_PROCESS.map((step) => (
                    <li
                      key={step.number}
                      className="relative flex items-start gap-4"
                    >
                      <span className="w-7 shrink-0 pt-2 font-display text-xl leading-none text-brand-text tabular-nums">
                        {step.number}
                      </span>
                      <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand bg-bg text-fg">
                        <ProcessIcon name={step.icon} />
                      </span>
                      <div className="min-w-0 pt-0.5">
                        <h3 className="text-sm font-semibold tracking-[0.14em] text-brand-text uppercase">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-base leading-relaxed text-fg-muted">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Column 3: Red Quote Panel */}
              <div className="quote-panel flex flex-col justify-between px-7 py-14 sm:px-8 lg:py-16">
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-display text-7xl leading-none text-fg/80"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 text-2xl leading-snug font-medium text-fg sm:text-3xl">
                    {PROFILE.quote}
                  </blockquote>
                  <p className="mt-7 font-script text-4xl text-fg">
                    {PROFILE.displayName}
                  </p>
                </div>

                <div className="mt-12 border-t border-fg/20 pt-6">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.18em] text-fg uppercase">
                    <span>{PROFILE.quoteClosing}</span>
                    <RedStar className="h-4 w-4 shrink-0 text-fg" />
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. ABOUT & EXPERIENCE */}
          <section
            id="about"
            aria-label="About and experience"
            className="scroll-mt-16 border-b border-line bg-panel/30"
          >
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-line lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:divide-x lg:divide-y-0">
              {/* Left: About story + Quick Facts */}
              <div className="space-y-8 px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                <div className="space-y-3">
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                    About
                  </p>
                  <h2 className="font-display text-3xl leading-[0.98] tracking-wide text-fg uppercase">
                    {ABOUT_CONTENT.heading}
                  </h2>
                </div>

                <div className="space-y-4 text-base leading-relaxed text-fg-muted">
                  {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="border border-line bg-bg">
                  <p className="border-b border-line bg-panel px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-brand-text uppercase">
                    Quick Facts
                  </p>
                  <dl className="divide-y divide-line/80">
                    {ABOUT_CONTENT.quickFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <dt className="text-xs font-medium tracking-[0.12em] text-fg-muted uppercase">
                          {fact.label}
                        </dt>
                        <dd className="text-base font-medium text-fg sm:text-right">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Right: Full Experience, Community & Education timeline */}
              <div
                id="experience"
                className="scroll-mt-16 space-y-8 px-5 py-14 sm:px-6 lg:px-8 lg:py-16"
              >
                <div className="space-y-2">
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                    Track Record
                  </p>
                  <h2 className="font-display text-3xl tracking-wide text-fg uppercase">
                    Experience, Community &amp; Education
                  </h2>
                </div>

                <ol className="relative space-y-6 border-l border-line pl-6">
                  {EXPERIENCE_ITEMS.map((item) => {
                    const style = EXP_TYPE_STYLE[item.type];
                    return (
                      <li key={item.id} className="relative min-w-0">
                        <span
                          aria-hidden="true"
                          className={`absolute top-5 -left-[29px] h-2.5 w-2.5 rounded-full ring-4 ring-bg ${style.dot}`}
                        />

                        <article className="border border-line bg-bg p-5">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`border px-2.5 py-0.5 text-xs font-semibold tracking-[0.08em] uppercase ${style.badge}`}
                                >
                                  {item.type}
                                </span>
                                {item.location ? (
                                  <span className="text-xs text-fg-muted">
                                    {item.location}
                                  </span>
                                ) : null}
                              </div>
                              <h3 className="pt-1 font-display text-xl tracking-wide text-fg uppercase">
                                {item.role}
                              </h3>
                              <p className="text-sm font-medium text-fg-muted">
                                {item.organization}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs font-semibold tracking-[0.1em] text-brand-text uppercase">
                              {item.period}
                            </span>
                          </div>

                          <ul className="mt-4 space-y-2 text-base leading-relaxed text-fg-muted">
                            {item.highlights.map((highlight, idx) => (
                              <li key={idx} className="flex gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1 w-1 shrink-0 bg-brand"
                                />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>

                          <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-line/70 pt-3.5">
                            {item.tags.map((tag) => (
                              <li
                                key={tag}
                                className="border border-line bg-panel px-2.5 py-0.5 text-xs text-fg-muted"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </article>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </section>

          {/* 6. WAF LAB: BUILD JOURNAL + INTERACTIVE SIMULATOR */}
          <section
            id="waf-lab"
            aria-label="Layer 7 WAF build journal and interactive simulator"
            className="scroll-mt-16 border-b border-line bg-bg"
          >
            <div className="mx-auto max-w-[1200px] space-y-14 px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
              <WafJournal showCta />
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                  Interactive Sandbox · Simulated
                </p>
                <WafSimulator />
              </div>
            </div>
          </section>

          {/* 7. CONTACT */}
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="scroll-mt-16 bg-bg"
          >
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10 lg:px-8 lg:py-20">
              {/* Left: Headline + CTA + Recruiter Brief */}
              <div className="space-y-4">
                <h2
                  id="contact-heading"
                  className="font-display text-5xl leading-[0.92] tracking-wide text-fg uppercase sm:text-6xl"
                >
                  <span className="inline-flex items-center gap-3">
                    <span>Let&apos;s work</span>
                    <RedStar className="h-5 w-5 text-brand" />
                  </span>
                  <span className="block">together</span>
                </h2>
                <p className="max-w-sm text-base leading-relaxed text-fg-muted">
                  {PROFILE.availability}. Reach out directly by email, Telegram,
                  LinkedIn, or GitHub.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-fg uppercase transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email me</span>
                  </a>
                  <CopyButton
                    value={recruiterBrief}
                    label="Copy recruiter brief"
                    copiedLabel="Brief copied"
                  />
                </div>
              </div>

              {/* Middle: Contact links */}
              <ul className="space-y-4">
                <li className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      aria-label={`Email: ${PROFILE.email}`}
                      className="group flex min-w-0 items-center gap-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-panel text-brand-text transition-colors group-hover:border-brand">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 truncate text-base text-fg transition-colors group-hover:text-brand-text">
                        {PROFILE.email}
                      </span>
                    </a>
                    <CopyButton
                      value={PROFILE.email}
                      label="Copy"
                      copiedLabel="Copied"
                    />
                  </div>
                </li>

                {[
                  {
                    label: "GitHub",
                    value: PROFILE.githubLabel,
                    href: PROFILE.githubUrl,
                    Icon: GitHubIcon,
                    external: true,
                  },
                  {
                    label: "LinkedIn",
                    value: PROFILE.linkedinLabel,
                    href: PROFILE.linkedinUrl,
                    Icon: LinkedInIcon,
                    external: true,
                  },
                  {
                    label: "Telegram",
                    value: PROFILE.telegramLabel,
                    href: PROFILE.telegramUrl,
                    Icon: Send,
                    external: true,
                  },
                  {
                    label: "Location",
                    value: PROFILE.location,
                    href: undefined,
                    Icon: MapPin,
                    external: false,
                    showClock: true,
                  },
                ].map((item) => {
                  const Icon = item.Icon;
                  const content = (
                    <span className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-panel text-brand-text transition-colors group-hover:border-brand">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-0.5 text-base text-fg transition-colors group-hover:text-brand-text">
                        <span className="truncate">{item.value}</span>
                        {"showClock" in item && item.showClock ? (
                          <LiveClock />
                        ) : null}
                      </span>
                    </span>
                  );

                  return (
                    <li key={item.label} className="min-w-0">
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer" : undefined}
                          aria-label={`${item.label}: ${item.value}`}
                          className="group block"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="group">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Right: Pure CSS laptop mockup showing this portfolio itself */}
              <div
                aria-hidden="true"
                className="mx-auto w-full max-w-[380px] lg:max-w-none"
              >
                <div className="laptop-frame">
                  <div className="border-2 border-line bg-[#110F0F] p-2.5">
                    <div className="overflow-hidden border border-line/70 bg-bg">
                      <div className="flex items-center justify-between border-b border-line px-3 py-1.5 text-[8px] font-semibold tracking-[0.16em] uppercase">
                        <span className="text-brand-text">Full-stack dev</span>
                        <span className="text-fg">Open to work ✦</span>
                      </div>
                      <div className="relative px-3 pt-2 pb-3">
                        <p className="portfolio-wordmark text-center font-display text-3xl leading-[0.85] tracking-wider uppercase">
                          PORTFOLIO
                        </p>
                        <div className="-mt-3 flex items-end justify-between gap-2">
                          <div>
                            <p className="font-script text-sm leading-none text-fg">
                              Hello, I&apos;m
                            </p>
                            <p className="font-display text-lg leading-[0.9] text-fg uppercase">
                              Gedion
                              <br />
                              Aschalew
                            </p>
                            <span className="mt-1.5 inline-block bg-brand px-2 py-0.5 text-[7px] font-semibold tracking-wider text-fg uppercase">
                              View projects
                            </span>
                          </div>
                          <div className="text-right font-display leading-tight text-brand-text">
                            <p className="text-xs">INSA</p>
                            <p className="text-xs">v0.3.0</p>
                            <p className="text-xs">5TH YR</p>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 border-t border-line bg-panel px-3 py-2">
                        {["01 WAF", "02 NetStitch", "03 PKI CA"].map((mini) => (
                          <div
                            key={mini}
                            className="border border-line bg-bg px-1.5 py-2 text-center text-[7px] font-semibold tracking-wider text-fg uppercase"
                          >
                            <span className="text-brand-text">
                              {mini.slice(0, 2)}
                            </span>{" "}
                            {mini.slice(3)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mx-auto -ml-[4%] h-3 w-[108%] border border-line bg-[linear-gradient(to_bottom,#2A2324_0%,#141111_100%)]" />
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}
