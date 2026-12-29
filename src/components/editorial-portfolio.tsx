"use client";

import { useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Code2,
  Compass,
  Download,
  Mail,
  MapPin,
  PenTool,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  EDUCATION,
  HERO_STATS,
  PROFILE,
  SELECTED_PROJECTS,
  SKILLS,
  WORK_PROCESS,
  type EditorialProject,
} from "@/data/profile";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function RedStar({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
    </svg>
  );
}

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

function ProjectCard({ project }: { project: EditorialProject }) {
  const [imgState, setImgState] = useState<"loading" | "ready" | "missing">(
    "loading"
  );

  const cardInner = (
    <article className="group flex h-full flex-col justify-between">
      {/* Visual / Screenshot slot (zooms smoothly on hover) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-line bg-panel">
        {imgState !== "missing" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.imageSrc}
            alt={`${project.title} screenshot`}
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
              {project.title}
            </span>
            <span className="text-xs text-fg-muted">
              Add {project.imagePlaceholderLabel}
            </span>
          </div>
        ) : null}

        <span
          className={`absolute top-3 right-3 border px-2.5 py-1 text-xs font-medium tracking-wider uppercase ${
            project.status === "Released"
              ? "border-line bg-bg/90 text-fg"
              : "border-brand bg-bg/90 text-brand-text"
          }`}
        >
          {project.status}
        </span>
      </div>

      {/* Caption row: red number, name, type, arrow */}
      <div className="flex items-start justify-between gap-4 border-b border-line pt-4 pb-4">
        <div className="flex min-w-0 items-start gap-3.5">
          <span className="font-display text-4xl leading-none tracking-tight text-brand tabular-nums">
            {project.number}
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-xl leading-tight tracking-wide text-fg uppercase">
              {project.title}
            </h3>
            <p className="mt-1 text-base leading-snug text-fg-muted">
              {project.type}
            </p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className={`mt-1 shrink-0 text-fg-muted transition-transform duration-200 ${
            project.href
              ? "group-hover:translate-x-1 group-hover:text-brand-text"
              : "opacity-45"
          }`}
        >
          <ArrowRight className="h-5 w-5" />
        </span>
      </div>
    </article>
  );

  if (project.href) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${project.title} — ${project.linkLabel}`}
        className="block h-full focus-visible:outline-2 focus-visible:outline-brand-text"
      >
        {cardInner}
      </a>
    );
  }

  return (
    <div
      aria-label={`${project.title} — ${project.linkLabel}`}
      className="h-full"
    >
      {cardInner}
    </div>
  );
}

export function EditorialPortfolio() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const heroRef = useRef<HTMLElement>(null);
  const [portraitState, setPortraitState] = useState<
    "loading" | "ready" | "missing"
  >("loading");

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
              {/* Giant red PORTFOLIO wordmark fading downward */}
              <div className="relative">
                <p
                  aria-hidden="true"
                  className="portfolio-wordmark pointer-events-none select-none text-center font-display text-[clamp(4.25rem,20.5vw,16.75rem)] leading-[0.84] tracking-[0.015em] uppercase"
                >
                  PORTFOLIO
                </p>

                {/* Desktop overlapping grid */}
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
                      className="mt-4 text-sm font-semibold tracking-[0.14em] text-brand-text uppercase"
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
                      <span>{PROFILE.location}</span>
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
                    </motion.div>
                  </div>

                  {/* CENTER: Overlapping portrait (below name & buttons on phone) */}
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
                            <User className="h-9 w-9 stroke-[1.4]" aria-hidden="true" />
                          </span>
                          <div className="space-y-1.5">
                            <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                              Portrait Placeholder
                            </p>
                            <p className="text-base text-fg-muted">
                              Add cut-out photo at{" "}
                              <span className="text-fg">public/portrait.webp</span>
                            </p>
                          </div>
                        </div>
                      ) : null}

                      {/* Soft bottom fade into obsidian ground */}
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

          {/* 3. SELECTED PROJECTS */}
          <section
            id="projects"
            aria-labelledby="selected-projects-heading"
            className="border-b border-line bg-panel/45"
          >
            <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                <h2
                  id="selected-projects-heading"
                  className="font-display text-3xl tracking-wide text-fg uppercase sm:text-4xl"
                >
                  Selected Projects
                </h2>
                <a
                  href={PROFILE.allProjectsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-fg-muted uppercase transition-colors hover:text-brand-text sm:text-sm"
                >
                  <span>View all projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-7">
                {SELECTED_PROJECTS.map((project) => (
                  <ProjectCard key={project.number} project={project} />
                ))}
              </div>
            </div>
          </section>

          {/* 4. THREE COLUMNS: Education & Skills | Work Process | Quote Panel */}
          <section
            aria-label="Background, process, and philosophy"
            className="border-b border-line"
          >
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-line lg:grid-cols-[1.12fr_1.12fr_0.86fr] lg:divide-x lg:divide-y-0">
              {/* Column 1: Education & Skills */}
              <div className="px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                <h2 className="font-display text-3xl tracking-wide text-fg uppercase">
                  Education &amp; Skills
                </h2>

                <div className="mt-8 space-y-5">
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                    Education &amp; Experience
                  </p>
                  <ul className="space-y-5">
                    {EDUCATION.map((item) => (
                      <li
                        key={item.degree}
                        className="flex flex-col gap-1 border-b border-line/70 pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                      >
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-fg">
                            {item.degree}
                          </h3>
                          <p className="text-base text-fg-muted">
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

                <div className="mt-10 space-y-4">
                  <p className="text-xs font-semibold tracking-[0.2em] text-brand-text uppercase">
                    Skills
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {SKILLS.map((skill) => (
                      <li
                        key={skill}
                        className="border border-line bg-panel px-3 py-1.5 text-xs font-medium tracking-[0.08em] text-fg uppercase transition-colors hover:border-brand-text"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Column 2: Work Process */}
              <div className="px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
                <h2 className="font-display text-3xl tracking-wide text-fg uppercase">
                  Work Process
                </h2>

                <ol className="relative mt-8 space-y-6">
                  {/* Vertical connecting line */}
                  <span
                    aria-hidden="true"
                    className="absolute top-5 bottom-5 left-[4rem] w-px -translate-x-1/2 bg-line"
                  />

                  {WORK_PROCESS.map((step) => (
                    <li key={step.number} className="relative flex items-start gap-4">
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

          {/* 5. CONTACT */}
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="bg-bg"
          >
            <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:px-8 lg:py-20">
              {/* Left: Headline */}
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
                  Open to remote and on-site engineering roles across full-stack
                  web, mobile, and security-focused systems.
                </p>
                <p className="inline-flex items-center gap-2 pt-2 text-xs font-semibold tracking-[0.18em] text-brand-text uppercase">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.topBarRight}</span>
                </p>
              </div>

              {/* Middle: Contact links with circular red-bordered icons */}
              <ul className="space-y-4">
                {[
                  {
                    label: "Email",
                    value: PROFILE.email,
                    href: `mailto:${PROFILE.email}`,
                    Icon: Mail,
                    external: false,
                  },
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
                  },
                ].map((item) => {
                  const Icon = item.Icon;
                  const content = (
                    <span className="flex items-center gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-panel text-brand-text transition-colors group-hover:border-brand">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 truncate text-base text-fg transition-colors group-hover:text-brand-text">
                        {item.value}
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
              <div aria-hidden="true" className="mx-auto w-full max-w-[380px] lg:max-w-none">
                <div className="laptop-frame">
                  {/* Screen lid */}
                  <div className="border-2 border-line bg-[#110F0F] p-2.5">
                    <div className="overflow-hidden border border-line/70 bg-bg">
                      {/* Mini top bar */}
                      <div className="flex items-center justify-between border-b border-line px-3 py-1.5 text-[8px] font-semibold tracking-[0.16em] uppercase">
                        <span className="text-brand-text">Full-stack dev</span>
                        <span className="text-fg">Open to work ✦</span>
                      </div>
                      {/* Mini hero */}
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
                      {/* Mini projects strip */}
                      <div className="grid grid-cols-3 gap-1.5 border-t border-line bg-panel px-3 py-2">
                        {["01 WAF", "02 NetStitch", "03 PKI CA"].map((mini) => (
                          <div
                            key={mini}
                            className="border border-line bg-bg px-1.5 py-2 text-center text-[7px] font-semibold tracking-wider text-fg uppercase"
                          >
                            <span className="text-brand-text">{mini.slice(0, 2)}</span>{" "}
                            {mini.slice(3)}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Laptop base */}
                  <div className="mx-auto h-3 w-[108%] -ml-[4%] border border-line bg-[linear-gradient(to_bottom,#2A2324_0%,#141111_100%)]" />
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Minimal footer */}
        <footer className="border-t border-line bg-panel/60">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs tracking-[0.14em] text-fg-muted uppercase sm:px-6 lg:px-8">
            <span>
              &copy; 2026 {PROFILE.displayName} ({PROFILE.alias})
            </span>
            <span>{PROFILE.location}</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
