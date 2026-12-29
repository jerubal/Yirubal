import type { Metadata } from "next";
import {
  EXPERIENCE_ITEMS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/profile";
import { ResumeToolbar } from "@/components/resume-toolbar";

export const metadata: Metadata = {
  title: "CV / Resume",
  description: `Curriculum Vitae of ${PROFILE.displayName} (${PROFILE.alias}) — ${PROFILE.shortRole}.`,
  alternates: { canonical: "/resume" },
};

function cleanHost(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const EXPERIENCE_ENTRY = EXPERIENCE_ITEMS.find(
  (item) => item.type === "Experience"
);
const EDUCATION_ENTRY = EXPERIENCE_ITEMS.find(
  (item) => item.type === "Education"
);
const COMMUNITY_ENTRY = EXPERIENCE_ITEMS.find(
  (item) => item.type === "Community"
);

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-2 flex items-center gap-2 border-b border-[#e4e7ec] pb-1">
      <span className="font-mono text-[9.5px] font-bold tracking-wider text-[#C8161D]">
        {index}
      </span>
      <h2 className="text-[10.5px] font-bold tracking-[0.12em] text-[#0f172a] uppercase">
        {title}
      </h2>
    </div>
  );
}

export default function ResumePage() {
  const siteHost = cleanHost(PROFILE.siteUrl);
  const githubDisplay = cleanHost(PROFILE.githubUrl);
  const linkedinDisplay = cleanHost(PROFILE.linkedinUrl);
  const telegramDisplay = cleanHost(PROFILE.telegramUrl);

  return (
    <div className="resume-page-shell min-h-screen bg-bg px-4 py-8 sm:px-6 sm:py-10 md:px-8">
      <ResumeToolbar />

      {/* Crisp printable A4 executive CV sheet */}
      <article
        aria-label={`Curriculum Vitae of ${PROFILE.displayName}`}
        className="resume-sheet mx-auto flex w-full max-w-[210mm] flex-col overflow-hidden border border-line bg-white text-[#181f2a] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.65)] sm:min-h-[297mm]"
      >
        <div className="h-[4px] w-full bg-[#C8161D]" aria-hidden="true" />

        <div className="flex flex-1 flex-col px-7 py-6 sm:px-[12mm] sm:py-[9mm]">
          {/* Header */}
          <header className="border-b border-[#e4e7ec] pb-3.5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h1 className="text-[26px] leading-none font-bold tracking-tight text-[#0b1220]">
                    {PROFILE.displayName}
                  </h1>
                  <span className="font-mono text-[11px] font-medium text-[#64748b]">
                    ({PROFILE.alias})
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] font-semibold text-[#C8161D]">
                  Full-Stack Software Engineer · Mobile Developer · AppSec Builder
                </p>
              </div>

              <div className="shrink-0 sm:text-right">
                <span className="inline-flex items-center gap-1.5 border border-[#f5c2c4] bg-[#fef2f2] px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-[#9f1217] uppercase">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#C8161D]"
                    aria-hidden="true"
                  />
                  Open to Remote &amp; On-Site
                </span>
                <p className="mt-1 font-mono text-[9.5px] text-[#64748b]">
                  {PROFILE.location} · {PROFILE.timezoneLabel}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[9.2px] text-[#334155]">
              <a
                href={`mailto:${PROFILE.email}`}
                className="hover:text-[#C8161D]"
              >
                {PROFILE.email}
              </a>
              <span className="text-[#cbd5e1]" aria-hidden="true">
                /
              </span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C8161D]"
              >
                {githubDisplay}
              </a>
              <span className="text-[#cbd5e1]" aria-hidden="true">
                /
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C8161D]"
              >
                {linkedinDisplay}
              </a>
              <span className="text-[#cbd5e1]" aria-hidden="true">
                /
              </span>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C8161D]"
              >
                {telegramDisplay}
              </a>
              <span className="text-[#cbd5e1]" aria-hidden="true">
                /
              </span>
              <a
                href={PROFILE.siteUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C8161D]"
              >
                {siteHost}
              </a>
            </div>
          </header>

          {/* 01 Profile */}
          <section className="mt-3.5">
            <SectionLabel index="01" title="Profile" />
            <p className="text-[10.4px] leading-[1.52] text-[#334155]">
              5th-year Software Engineering student at Mekelle University building
              fast, security-minded web and mobile applications with{" "}
              <strong className="font-semibold text-[#0f172a]">
                Next.js, TypeScript, Go, Spring Boot, Python, and Flutter
              </strong>
              . Brings hands-on enterprise security experience from Ethiopia&apos;s
              Information Network Security Administration (INSA) spanning PKI/X.509
              lifecycle tooling, cross-platform mTLS deployment, and cyber audit —
              pairing systems-level discipline with clear technical writing.
            </p>
          </section>

          {/* 02 Experience */}
          {EXPERIENCE_ENTRY ? (
            <section className="mt-3.5">
              <SectionLabel index="02" title="Experience" />
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[11px] font-bold text-[#0f172a]">
                    {EXPERIENCE_ENTRY.role}
                  </h3>
                  <span className="font-mono text-[9.2px] font-medium text-[#475569] tabular-nums">
                    {EXPERIENCE_ENTRY.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[9.8px] font-medium text-[#C8161D]">
                  {EXPERIENCE_ENTRY.organization}
                  {EXPERIENCE_ENTRY.location
                    ? ` · ${EXPERIENCE_ENTRY.location}`
                    : ""}
                </p>
                <ul className="mt-1.5 space-y-1 text-[9.9px] leading-[1.44] text-[#334155]">
                  {EXPERIENCE_ENTRY.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[5.5px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#C8161D]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          {/* 03 All 9 Projects */}
          <section className="mt-3.5">
            <SectionLabel
              index="03"
              title={`Selected Projects (${PROJECTS.length})`}
            />
            <div className="space-y-2.5">
              {PROJECTS.map((project) => {
                const primaryRepo = project.links.find((l) => l.href)?.href;
                return (
                  <div key={project.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5">
                        <h3 className="text-[10.4px] font-bold text-[#0f172a]">
                          {project.title}
                        </h3>
                        <span className="text-[9px] font-medium text-[#64748b]">
                          {project.timeframe.toLowerCase().includes(project.status.toLowerCase())
                            ? project.timeframe
                            : `${project.timeframe} · ${project.status}`}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[8.4px] text-[#9f1217]">
                        {project.tech.slice(0, 5).join(" · ")}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[9.4px] leading-[1.4] text-[#334155]">
                      {project.caseStudy.tldr.result}
                      {primaryRepo ? (
                        <span className="text-[#64748b]">
                          {" "}
                          ({cleanHost(primaryRepo)})
                        </span>
                      ) : null}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 04 Technical Skills */}
          <section className="mt-3.5">
            <SectionLabel index="04" title="Technical Skills" />
            <div className="grid grid-cols-1 gap-2 border border-[#e4e7ec] bg-[#f8fafc] p-2.5 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="min-w-0">
                  <p className="font-mono text-[8.6px] font-semibold tracking-wider text-[#9f1217] uppercase">
                    {group.title}
                  </p>
                  <p className="mt-0.5 text-[9.3px] leading-[1.38] text-[#334155]">
                    {group.skills.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 05 Education & 06 Community */}
          <section className="mt-3.5 grid grid-cols-1 gap-4 pb-5 sm:grid-cols-2">
            {EDUCATION_ENTRY ? (
              <div className="min-w-0">
                <SectionLabel index="05" title="Education" />
                <h3 className="text-[10.3px] font-bold text-[#0f172a]">
                  {EDUCATION_ENTRY.role}
                </h3>
                <p className="mt-0.5 text-[9.6px] font-medium text-[#C8161D]">
                  {EDUCATION_ENTRY.organization}
                </p>
                <p className="mt-0.5 text-[9.3px] leading-[1.4] text-[#475569]">
                  {EDUCATION_ENTRY.highlights[0]}
                </p>
              </div>
            ) : null}

            {COMMUNITY_ENTRY ? (
              <div className="min-w-0">
                <SectionLabel index="06" title="Community & Writing" />
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[10.3px] font-bold text-[#0f172a]">
                    {COMMUNITY_ENTRY.role}
                  </h3>
                  <span className="shrink-0 font-mono text-[8.8px] text-[#64748b] tabular-nums">
                    {COMMUNITY_ENTRY.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[9.6px] font-medium text-[#C8161D]">
                  {COMMUNITY_ENTRY.organization}
                </p>
                <p className="mt-0.5 text-[9.3px] leading-[1.4] text-[#475569]">
                  {COMMUNITY_ENTRY.highlights[1]}
                </p>
              </div>
            ) : null}
          </section>

          <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e7ec] pt-2.5 font-mono text-[8.6px] text-[#64748b]">
            <span>Languages: {PROFILE.languages}</span>
            <span>
              Interactive case studies &amp; diagrams:{" "}
              <a
                href={PROFILE.siteUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#9f1217] hover:underline"
              >
                {siteHost}
              </a>
            </span>
          </footer>
        </div>
      </article>
    </div>
  );
}
