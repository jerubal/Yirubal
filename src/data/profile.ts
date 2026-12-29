export interface ArchitectureNode {
  id: string;
  label: string;
  subtitle: string;
  plane: "edge" | "inspection" | "control" | "data";
  role: string;
  detail: string;
  x: number;
  y: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface FieldNote {
  id: string;
  title: string;
  body: string;
}

export type ProjectStatus = "Released" | "In progress" | "Private";

export interface EditorialProject {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  type: string;
  status: ProjectStatus;
  summary: string;
  cardSummary: string;
  role: string;
  timeframe: string;
  tech: string[];
  featured?: boolean;
  imageSrc: string;
  imagePlaceholderLabel: string;
  links: {
    label: string;
    href?: string;
    note?: string;
  }[];
  caseStudy: {
    tldr: {
      problem: string;
      role: string;
      result: string;
    };
    beforeAfter?: {
      beforeTitle: string;
      before: string[];
      afterTitle: string;
      after: string[];
    };
    cliPreview?: {
      caption: string;
      lines: { prompt?: string; output: string }[];
    };
    overview: string;
    challenge: string;
    approach: string[];
    outcome: string;
    architecture?: {
      caption: string;
      nodes: ArchitectureNode[];
      edges: ArchitectureEdge[];
    };
    fieldNotes: FieldNote[];
  };
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Experience" | "Community" | "Education";
  location?: string;
  highlights: string[];
  tags: string[];
}

export interface SimulatedProbe {
  id: string;
  label: string;
  method: "GET" | "POST";
  path: string;
  header: string;
  verdict: "ALLOW" | "INSPECT" | "BLOCK";
  statusCode: number;
  ruleId: string;
  plane: string;
  reason: string;
  latencyLabel: string;
  matchedPattern?: string;
  plainExplanation?: string;
}

export interface BuildJournalEntry {
  id: string;
  index: string;
  tag: string;
  status: "Active" | "Design Note" | "Planned";
  title: string;
  broke: string;
  fixed: string;
  learned: string;
}

export const PROFILE = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yirubal.vercel.app",
  topBarLeft: "Full-stack developer",
  topBarRight: "Open to work",
  greeting: "Hello, I'm",
  firstName: "GEDION",
  lastName: "ASCHALEW",
  displayName: "Gedion Aschalew",
  alias: "Yirubal",
  shortRole: "Full-Stack Software Engineer",
  role: "Full-Stack Software Engineer · Mobile Developer · Cybersecurity Enthusiast",
  tagline: "Building secure, fast web & mobile systems.",
  intro:
    "5th-year Software Engineering student building fast web and mobile systems with a stubborn bias toward knowing how things break before shipping them.",
  availability: "Open to remote & on-site engineering roles",
  location: "Mekelle, Ethiopia",
  timezone: "Africa/Addis_Ababa",
  timezoneLabel: "EAT (UTC+3)",
  languages: "English · Amharic",
  resumePath: "/resume.pdf",
  portraitSrc: "/portrait.webp",
  allProjectsUrl: "https://github.com/jerubal?tab=repositories",
  email: "yirubal117@gmail.com",
  githubLabel: "github.com/jerubal",
  githubUrl: "https://github.com/jerubal",
  linkedinLabel: "linkedin.com/in/YirubAl",
  linkedinUrl: "https://linkedin.com/in/YirubAl",
  telegramLabel: "@hacknow11",
  telegramUrl: "https://t.me/hacknow11",
  quote: "Build it, then try to break it.",
  quoteClosing: "Let's build something solid.",
  copyrightYear: 2026,
} as const;

export const HERO_STATS = [
  { value: "INSA", label: "Internship · Mar–Apr 2026" },
  { value: "v0.3.0", label: "NetStitch release" },
  { value: "5th year", label: "Software Engineering" },
] as const;

export const PROOF_ITEMS = [
  {
    label: "INSA intern",
    detail: "PKI, Secure Dev & Audit",
    href: "/#experience",
    external: false,
    icon: "shield" as const,
  },
  {
    label: "NetStitch v0.3.0",
    detail: "Release + Burp JAR",
    href: "https://github.com/jerubal/Yirubal-s-Firewall/releases/tag/v0.3.0",
    external: true,
    icon: "terminal" as const,
  },
  {
    label: "68 Python tests",
    detail: "6-job CI incl. Docker E2E",
    href: "https://github.com/jerubal/Yirubal-s-Firewall/actions",
    external: true,
    icon: "check" as const,
  },
  {
    label: "9 projects",
    detail: "6 public GitHub repos",
    href: "/projects",
    external: false,
    icon: "folder" as const,
  },
] as const;

export const ABOUT_CONTENT = {
  heading: "I write systems assuming the internet is already poking at them.",
  paragraphs: [
    "I'm Gedion Aschalew (online as Yirubal), a 5th-year Software Engineering student at Mekelle University building fast web and mobile applications—with a stubborn bias toward knowing how things break before shipping them.",
    "During my internship at Ethiopia's Information Network Security Administration (INSA), I worked across PKI Operations, Secure System Development, and Cyber Audit: shipping role-based X.509 certificate tooling, wrestling mTLS into behaving on both Nginx and Windows Server IIS, and giving a talk on digital forensics basics.",
    "Outside classes and compilers, I run @hacknow11, a student cybersecurity Telegram channel where I translate red/blue teaming, honeypots, SSL pinning, and password hygiene into plain, unscripted language.",
  ],
  quickFacts: [
    { label: "Location", value: "Mekelle, Ethiopia" },
    { label: "Timezone", value: "EAT (UTC+3)" },
    { label: "Languages", value: "English · Amharic" },
    { label: "Focus", value: "Full-Stack · Mobile · AppSec" },
    { label: "Community", value: "Creator @hacknow11" },
  ],
} as const;

export const EDUCATION = [
  {
    degree: "BSc in Software Engineering",
    institution: "Mekelle University — EiT-M",
    period: "5th year · In progress",
  },
  {
    degree: "Cybersecurity & Software Dev Intern",
    institution: "INSA, Ethiopia",
    period: "Mar–Apr 2026",
  },
  {
    degree: "Founder & Technical Writer",
    institution: "@hacknow11 · Telegram Channel",
    period: "2026 – Present",
  },
] as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend-mobile",
    code: "01 / UI & MOBILE",
    title: "Frontend & Mobile",
    description:
      "Responsive interfaces and offline-first mobile apps built for real devices.",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Flutter",
      "Dart",
      "HTML / CSS",
    ],
  },
  {
    id: "backend-data",
    code: "02 / SERVICES",
    title: "Backend & Databases",
    description:
      "Reverse proxies, typed APIs, and relational storage designed to stay predictable.",
    skills: [
      "Go",
      "Node.js",
      "Java (Spring Boot)",
      "Python",
      "REST APIs",
      "PostgreSQL",
      "MariaDB",
      "MySQL",
      "SQLite",
      "Redis",
    ],
  },
  {
    id: "security-systems",
    code: "03 / DEFENSE",
    title: "Cybersecurity & Systems",
    description:
      "Hands-on experience with PKI, traffic inspection, identity, and mobile analysis.",
    skills: [
      "Layer 7 WAF",
      "PKI / X.509",
      "OpenSSL",
      "Bouncy Castle",
      "SoftHSM2 (PKCS#11)",
      "mTLS (Nginx & IIS)",
      "Keycloak",
      "Frida",
      "MobSF",
      "Wazuh",
      "Nmap",
      "Burp Suite",
    ],
  },
  {
    id: "infra-tools",
    code: "04 / TOOLING",
    title: "Tools & Infrastructure",
    description:
      "Everyday environments for reproducible builds, testing, and lab work.",
    skills: [
      "Docker",
      "Nginx",
      "Linux (Kali)",
      "Git & GitHub",
      "GitHub Actions",
      "Apache Hadoop",
    ],
  },
];

export const SKILLS = SKILL_GROUPS.flatMap((group) => group.skills);

export const WORK_PROCESS = [
  {
    number: "01",
    title: "Understand",
    description:
      "Clarify goals, threat surface, scope, and constraints before writing code.",
    icon: "compass",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Separate data and control planes, define clear APIs, and map edge cases.",
    icon: "pen",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Implement clean, typed software with fail-closed security defaults.",
    icon: "code",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Verify behavior with unit tests, CI checks, and realistic lab runs.",
    icon: "shield",
  },
  {
    number: "05",
    title: "Ship",
    description:
      "Tag clean releases, document usage plainly, and refine from feedback.",
    icon: "send",
  },
] as const;

export const PROJECTS: EditorialProject[] = [
  {
    slug: "layer-7-waf",
    number: "01",
    title: "Server-Side Layer 7 WAF",
    shortTitle: "Layer 7 WAF",
    category: "Capstone · Systems & Security",
    type: "Go · Next.js · Capstone (Not public yet)",
    status: "In progress",
    summary:
      "A strictly server-side Layer 7 Web Application Firewall in Go featuring a dual-plane reverse-proxy inspection pipeline and Next.js management dashboard.",
    cardSummary:
      "Separates HTTP inspection from the app process with a dual-plane Go reverse proxy and out-of-band Next.js control dashboard.",
    role: "Lead Architect & Developer",
    timeframe: "Final-Year BSc Capstone · In Progress",
    tech: ["Go", "Reverse Proxy", "React", "Next.js", "TypeScript"],
    featured: true,
    imageSrc: "/projects/waf.webp",
    imagePlaceholderLabel: "public/projects/waf.webp",
    links: [
      {
        label: "Not Public Yet",
        note: "Final-year BSc capstone currently in active development — repository will be linked here once published.",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "Embedding security checks inside each app process ties defense to one runtime and lets abusive traffic reach app threads first.",
        role:
          "Lead architect and sole developer for my final-year BSc capstone at Mekelle University.",
        result:
          "Dual-plane Go reverse-proxy architecture and Next.js dashboard layout in active development; load tests pending.",
      },
      beforeAfter: {
        beforeTitle: "Before (app-embedded checks)",
        before: [
          "Security middleware duplicated across every language runtime.",
          "Malicious payloads consume application CPU before being dropped.",
          "Rule changes require touching or redeploying service code.",
        ],
        afterTitle: "After (dual-plane Go proxy)",
        after: [
          "One language-agnostic Go reverse proxy inspects HTTP at the edge.",
          "Normalized requests are filtered before ever reaching the origin app.",
          "Out-of-band Next.js control plane manages rules without blocking traffic.",
        ],
      },
      overview:
        "Most app-level defense talks blur RASP agents with network proxies. This capstone stays strictly server-side: HTTP traffic enters a Go reverse proxy, passes through a structured inspection plane, and only forwards clean requests to the upstream application.",
      challenge:
        "Separating the data plane (fast request forwarding and inspection) from the control plane (policy management, logs, and observability) without making the dashboard a bottleneck or burying operators in unreadable raw logs.",
      approach: [
        "Designed a dual-plane architecture in Go separating proxy traffic inspection from administrative control APIs.",
        "Modeled deterministic request inspection stages for HTTP normalization, rule matching, and upstream forwarding.",
        "Built a React / Next.js + TypeScript dashboard layout for inspecting decisions, managing rules, and reviewing request verdicts.",
      ],
      outcome:
        "Currently in active development as my final-year BSc Software Engineering capstone at Mekelle University. No synthetic benchmark numbers are listed until real load tests are complete.",
      architecture: {
        caption:
          "Click any node to inspect how traffic separates across the data and control planes.",
        nodes: [
          {
            id: "client",
            label: "HTTP Client",
            subtitle: "External Traffic",
            plane: "edge",
            role: "Ingress",
            detail:
              "Untrusted HTTP requests arrive from browsers, API consumers, or scanners before ever touching the origin service.",
            x: 70,
            y: 120,
          },
          {
            id: "proxy",
            label: "Go Reverse Proxy",
            subtitle: "Data Plane Entry",
            plane: "edge",
            role: "Termination & Normalization",
            detail:
              "Terminates incoming connections, normalizes headers and paths so evasion tricks collapse early, and prepares the request context.",
            x: 260,
            y: 120,
          },
          {
            id: "inspect",
            label: "Inspection Pipeline",
            subtitle: "Layer 7 Engine",
            plane: "inspection",
            role: "Policy Evaluation",
            detail:
              "Evaluates requests strictly server-side (not RASP) against loaded rule sets to allow, flag, or drop malicious payloads.",
            x: 470,
            y: 120,
          },
          {
            id: "upstream",
            label: "Upstream App",
            subtitle: "Protected Origin",
            plane: "data",
            role: "Forwarded Target",
            detail:
              "Only requests cleared by the inspection pipeline are proxied onward, keeping the origin isolated from direct probing.",
            x: 680,
            y: 120,
          },
          {
            id: "control",
            label: "Next.js Dashboard",
            subtitle: "Control Plane UI",
            plane: "control",
            role: "Rules & Observability",
            detail:
              "Manages inspection policies and renders verdicts out-of-band so UI interactions never sit in the hot request path.",
            x: 470,
            y: 255,
          },
        ],
        edges: [
          { from: "client", to: "proxy", label: "HTTP/S" },
          { from: "proxy", to: "inspect", label: "Normalized" },
          { from: "inspect", to: "upstream", label: "200 Allow" },
          { from: "control", to: "inspect", label: "Policy / Logs" },
        ],
      },
      fieldNotes: [
        {
          id: "waf-not-rasp",
          title: "Why server-side proxy instead of RASP?",
          body: "RASP lives inside your app process, which is great until your stack changes or a team runs three different runtimes. Putting a Go reverse proxy in front keeps protection language-agnostic—and if a noisy scanner hits you, your app never even wastes a thread parsing the request.",
        },
        {
          id: "waf-metrics",
          title: "Why there are no fake '99.9% blocked' charts here",
          body: "Every second student security project slaps a random latency graph on the README. Until I finish repeatable load tests against the finished pipeline, honest status beats decorative numbers.",
        },
      ],
    },
  },
  {
    slug: "netstitch",
    number: "02",
    title: "NetStitch — Network–Web Attack Surface Stitching Tool",
    shortTitle: "NetStitch",
    category: "Open Source · AppSec & Recon Tooling",
    type: "Python · SQLite WAL · Burp Montoya · v0.3.0",
    status: "Released",
    summary:
      "Unified recon-to-Burp pipeline stitching Nmap and Masscan discovery, fail-closed CIDR/domain scope checks, active fingerprinting, and SNI-aware vhost replay into a SQLite WAL asset graph with a Montoya Burp Suite extension.",
    cardSummary:
      "Bridges Nmap/Masscan recon directly into Burp Suite with fail-closed scope guards, SQLite WAL state, and 6-job CI incl. live Docker lab E2E.",
    role: "Creator & Sole Developer",
    timeframe: "Dec 2026 · v0.3.0",
    tech: [
      "Python 3.11+",
      "SQLite WAL",
      "Nmap",
      "Java 17",
      "Burp Montoya API",
      "Docker",
      "GitHub Actions",
    ],
    featured: true,
    imageSrc: "/projects/netstitch.webp",
    imagePlaceholderLabel: "public/projects/netstitch.webp",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/jerubal/Yirubal-s-Firewall",
        note: "Repository URL retains its original name (Yirubal-s-Firewall); the packaged tool is NetStitch.",
      },
      {
        label: "Release v0.3.0",
        href: "https://github.com/jerubal/Yirubal-s-Firewall/releases/tag/v0.3.0",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "Pentesters run Nmap/Masscan separately from Burp Suite, manually parsing XML and rebuilding target URLs without unified scope checks.",
        role:
          "Creator and sole developer — Python CLI/bridge/graph engine, Java 17 Burp Montoya extension, Docker lab, and GitHub Actions CI.",
        result:
          "Released v0.3.0 on GitHub with 68 passing Python tests, 6/6 green CI jobs (including live Docker lab E2E with real Nmap), and SARIF/HTML/Markdown reports.",
      },
      beforeAfter: {
        beforeTitle: "Manual Nmap-to-Burp workflow",
        before: [
          "Run Nmap and export raw XML files across separate folders.",
          "Manually pick out web ports, check TLS certs, and guess virtual hosts.",
          "Re-verify every IP/CIDR and exclusion by hand before touching Burp.",
          "Copy-paste URLs into Burp Repeater/Site Map one host at a time.",
          "Reconcile scan diffs and build reports manually from scattered notes.",
        ],
        afterTitle: "Single NetStitch pipeline",
        after: [
          "One fail-closed CLI enforces IPv4/IPv6 CIDR, domain, and --exclude rules.",
          "Fingerprints HTTP/HTTPS/h2/ws, extracts X.509 SANs, and replays SNI vhosts.",
          "Persists hosts, states, and diffs inside one idempotent SQLite WAL graph.",
          "Authenticated loopback bridge feeds leased handoffs straight into Burp Suite.",
          "Generates deterministic Markdown, XSS-safe HTML, and SARIF 2.1.0 reports.",
        ],
      },
      cliPreview: {
        caption:
          "Verified NetStitch CLI output showing dry-run scope check, scan, and report generation (real Nmap 7.80 run on localhost).",
        lines: [
          {
            prompt:
              "python -m netstitch.cli scan --db test.db --scope 127.0.0.1 --ports 80 --dry-run 127.0.0.1",
            output:
              "dry-run scan_id=1: nmap -Pn -sV --open -p 80 -T3 --max-rate 100 --scan-delay 100ms --script ssl-cert,http-title,http-headers,http-methods --script-args http-methods.test-all=false --script-timeout 15s -oX - -- 127.0.0.1",
          },
          {
            prompt:
              "python -m netstitch.cli scan --db test.db --scope 127.0.0.1 --ports 80 127.0.0.1",
            output: "scan_id=2 complete: hosts=0 ports=0 handoffs=0",
          },
          {
            prompt:
              "python -m netstitch.cli report --db test.db --format markdown --out report.md",
            output: "Report written to report.md",
          },
        ],
      },
      overview:
        "Network scanners and web proxies usually live in separate silos—teams run Nmap, squint at XML, and manually rebuild URLs in Burp Suite. NetStitch stitches discovery directly into web testing through a persistent SQLite WAL asset graph, fail-closed scope guardrails, and an authenticated loopback bridge feeding a themed Burp Suite Montoya extension.",
      challenge:
        "Enforcing strict fail-closed scope rules across CIDR targets, exclusions, Masscan imports, DNS resolution, SNI vhost replay, and HTTP redirects while guaranteeing that bridge handoffs survive restarts without ever storing or logging session credentials.",
      approach: [
        "Built a fail-closed IPv4/IPv6 CIDR and domain allowlist/denylist (C1) with post-DNS rebinding guards, anti-argv-injection validators, and strict --exclude precedence backed by idempotent natural-key upserts in SQLite WAL.",
        "Implemented controlled Nmap subprocess execution (standard/full_state profiles, --dry-run) plus a Masscan JSON/JSONL adapter (NFR-8), active protocol fingerprinting (http/https/h2/h2c/ws/wss/non-http), optional DER X.509 SAN extraction, SNI-aware vhost replay, asymmetric-state correlation, and scan-scope-aware diffing with headless watch mode.",
        "Created an authenticated loopback bridge (127.0.0.1:8765, 256-bit bearer token, anti-CSRF/DNS-rebinding checks) and a Java 17 Burp Suite Montoya 2023.1 extension featuring a themed NetStitch UI tab, origin-scoped memory-only FR-9 session replay, and atomic handoff leasing.",
        "Shipped deterministic Markdown, XSS-safe HTML, and SARIF 2.1.0 reports, a redacted UTC JSONL oplog, and a 6-job GitHub Actions CI pipeline including an air-gapped Docker lab running real Nmap E2E.",
      ],
      outcome:
        "Released v0.3.0 on GitHub Releases with Python wheel/sdist artifacts, the Burp extension JAR, and SHA256SUMS. All 68 Python tests pass locally and all 6 GitHub Actions CI jobs pass on main (Python 3.11–3.13 coverage gates, JDK 17 / Gradle 9.9.4 / JUnit 5 build, Docker CLI smoke test, and live Docker lab E2E).",
      architecture: {
        caption:
          "Click any stage to trace how discovery stays scope-checked and synchronized with Burp Suite.",
        nodes: [
          {
            id: "discovery",
            label: "Nmap / Masscan",
            subtitle: "Recon Inputs",
            plane: "edge",
            role: "Discovery & Import",
            detail:
              "Ingests controlled Nmap XML (via defusedxml) and Masscan -oJ JSON/JSONL sweeps into one normalized scan model.",
            x: 70,
            y: 70,
          },
          {
            id: "scope",
            label: "Scope Allowlist",
            subtitle: "Fail-Closed C1",
            plane: "inspection",
            role: "Policy Guard",
            detail:
              "Validates IPv4/IPv6 CIDRs, domains, and --exclude precedence before DNS, probing, vhost replay, or forwarding to Burp.",
            x: 70,
            y: 240,
          },
          {
            id: "graph",
            label: "SQLite WAL Graph",
            subtitle: "Assets & Handoffs",
            plane: "data",
            role: "Persistent State",
            detail:
              "Stores hosts, ports, vhosts, asymmetric states, diffs, and atomic handoff leases; exports Markdown, HTML, and SARIF 2.1.0 reports.",
            x: 375,
            y: 155,
          },
          {
            id: "bridge",
            label: "Loopback Bridge",
            subtitle: "127.0.0.1:8765",
            plane: "control",
            role: "Authenticated API",
            detail:
              "Serves /health, /pending, /ack, /fail, /observe, /events, and /provenance with a 256-bit bearer token and anti-DNS-rebinding checks.",
            x: 680,
            y: 70,
          },
          {
            id: "burp",
            label: "Burp Extension",
            subtitle: "Montoya UI Tab",
            plane: "edge",
            role: "Web Testing Client",
            detail:
              "Polls leased handoffs without auto-following redirects, replays memory-only FR-9 sessions, and surfaces live status in a themed NetStitch tab.",
            x: 680,
            y: 240,
          },
        ],
        edges: [
          { from: "discovery", to: "scope", label: "Validate" },
          { from: "scope", to: "graph", label: "In-Scope" },
          { from: "graph", to: "bridge", label: "Leased Jobs" },
          { from: "bridge", to: "burp", label: "Bearer Token" },
          { from: "burp", to: "graph", label: "Observe" },
        ],
      },
      fieldNotes: [
        {
          id: "netstitch-exclude-precedence",
          title: "Why --exclude has to win unconditionally",
          body: "Shared-IP vhost overrides are useful until an excluded host sneaks through on the same IP. Auditing the pipeline caught both an override precedence gap in vhost replay and CIDR passthrough for Nmap --exclude—now exclusions run before every override.",
        },
        {
          id: "netstitch-real-nmap",
          title: "Mock tests don't catch Nmap's 1990s port table",
          body: "In the live air-gapped Docker lab E2E, real Nmap labeled port 8081 as blackice-icecap instead of HTTP, which broke scheme guessing. Blocking only definite non-web services and falling back to a curated port map fixed it for good.",
        },
      ],
    },
  },
  {
    slug: "pki-certificate-management",
    number: "03",
    title: "PKI Certificate Issuing CA Portal",
    shortTitle: "PKI Issuing CA",
    category: "INSA Internship · Enterprise Security",
    type: "Java 21 · Spring Boot 3.4 · SoftHSM2",
    status: "Released",
    summary:
      "High-availability enterprise X.509 Certificate Authority portal with PKCS#11 SoftHSM2 key isolation, HA Spring Boot API nodes behind Nginx, dedicated Redis-cached OCSP responder, automated CRL updates, LDAP publishing, and a React CA chain visualizer.",
    cardSummary:
      "Automates X.509 CA lifecycle with SoftHSM2 key isolation, HA Spring Boot nodes behind Nginx, and a Redis-cached OCSP responder.",
    role: "Full-Stack Developer (INSA Intern Team & Solo Continuation)",
    timeframe: "Mar – Apr 2026 (continued to Jul 2026)",
    tech: [
      "Java 21",
      "Spring Boot 3.4",
      "React",
      "Bouncy Castle",
      "SoftHSM2 (PKCS#11)",
      "MariaDB",
      "Redis",
      "Nginx",
      "Docker",
    ],
    featured: true,
    imageSrc: "/projects/pki-ca.webp",
    imagePlaceholderLabel: "public/projects/pki-ca.webp",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/jerubal/New-Project",
        note: "Public PKI Issuing CA repository including Docker Compose HA topology, Flyway migrations, Postman collection, and GitHub Actions CI.",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "Manual certificate issuance and flat PEM files on disk expose CA private keys and make revocation (CRL/OCSP) fragile.",
        role:
          "Full-stack developer with the INSA intern team (Mar–Apr 2026), then solo continuation hardening the HA stack through Jul 2026.",
        result:
          "Public containerized HA Issuing CA on GitHub with SoftHSM2 PKCS#11 isolation, Redis-cached OCSP node, Flyway migrations, and CI checks.",
      },
      beforeAfter: {
        beforeTitle: "Before (manual OpenSSL workflows)",
        before: [
          "CA private keys stored as plain PEM files on application disks.",
          "One-off OpenSSL commands with inconsistent CSR policy enforcement.",
          "Revocation checks coupled to the same server as admin operations.",
        ],
        afterTitle: "After (HA Issuing CA Portal)",
        after: [
          "Keys generated and signed inside SoftHSM2 over PKCS#11 handles.",
          "Automated CSR checks reject MD2/MD4/MD5/SHA-1 and weak RSA/EC keys.",
          "Two Nginx-balanced API nodes separated from a Redis-cached OCSP node.",
        ],
      },
      overview:
        "Started with the intern team during my Mar–Apr 2026 internship at Ethiopia's Information Network Security Administration (INSA), then expanded independently through Jul 2026 into a containerized high-availability PKI Issuing CA stack. It handles Root/Intermediate CA initialization, strict CSR validation, end-entity certificate lifecycle, automated CRL generation, LDAP directory publishing, and a separated OCSP responder.",
      challenge:
        "Isolating CA private keys inside a PKCS#11 boundary (SoftHSM2) while keeping two load-balanced API nodes race-condition-free with database pessimistic locking and separating public OCSP validation traffic from sensitive CA admin endpoints.",
      approach: [
        "Implemented Root/Subordinate CA setup, CSR Proof-of-Possession & policy validation (rejecting MD2/MD4/MD5/SHA-1, enforcing RSA ≥ 2048 & EC ≥ 256), and certificate issuance/revocation using Spring Boot 3.4, Java 21 LTS, and Bouncy Castle.",
        "Offloaded key generation and signing to SoftHSM v2 over SunPKCS11 so the database only stores HSM:<serial_number> references instead of raw private keys.",
        "Orchestrated an isolated Docker Compose HA topology with Nginx 1.27 load balancing two API nodes (app_node1, app_node2), a dedicated Redis-cached OCSP node, MariaDB 11.4 with Flyway migrations, and scheduled/event-driven CRL regeneration plus LDAP publishing.",
        "Hardened the codebase with CSPRNG serials, AKI/SKI extension fixes, IDOR checks, encrypted key columns, rate limiting, and JWT auth, paired with a React + Vite CA hierarchy tree visualizer and CI pipeline.",
      ],
      outcome:
        "Initial PKI Certificate Management prototype delivered during the Mar–Apr 2026 INSA internship; extended and hardened independently through Jul 2026 on GitHub with multi-node HA Docker Compose, automated JUnit tests, Flyway schema migrations, Postman API collection, and hardened default-credential/HSM checks.",
      architecture: {
        caption:
          "Click any component to inspect how the HA Issuing CA separates admin operations from OCSP validation.",
        nodes: [
          {
            id: "nginx",
            label: "Nginx 1.27 LB",
            subtitle: "TLS Termination",
            plane: "edge",
            role: "Ingress & Routing",
            detail:
              "Load-balances CA management traffic across two Spring Boot API nodes and routes validation requests to the dedicated OCSP responder.",
            x: 70,
            y: 155,
          },
          {
            id: "ca-nodes",
            label: "HA CA Nodes",
            subtitle: "Spring Boot 3.4",
            plane: "inspection",
            role: "Issuance & Policy",
            detail:
              "Two stateless API nodes enforcing JWT auth, CSR policy checks, rate limiting, CRL updates, and LDAP publishing with pessimistic locking.",
            x: 375,
            y: 70,
          },
          {
            id: "ocsp",
            label: "OCSP Responder",
            subtitle: "Dedicated Node",
            plane: "control",
            role: "Public Validation",
            detail:
              "Isolated revocation-checking service backed by Redis caching so high-throughput validation stays decoupled from CA admin endpoints.",
            x: 375,
            y: 240,
          },
          {
            id: "hsm",
            label: "SoftHSM2",
            subtitle: "PKCS#11 Store",
            plane: "data",
            role: "Key Isolation",
            detail:
              "Generates and signs with RSA/EC CA keys directly on the PKCS#11 token so private keys never leave the hardware boundary.",
            x: 680,
            y: 70,
          },
          {
            id: "store",
            label: "MariaDB & Redis",
            subtitle: "State & Cache",
            plane: "data",
            role: "Persistence & Cache",
            detail:
              "MariaDB 11.4 stores certificates, CRLs, profiles, and audit logs via Flyway; Redis 7.4 caches OCSP responses.",
            x: 680,
            y: 240,
          },
        ],
        edges: [
          { from: "nginx", to: "ca-nodes", label: "Admin / CSR" },
          { from: "nginx", to: "ocsp", label: "OCSP Req" },
          { from: "ca-nodes", to: "hsm", label: "PKCS#11" },
          { from: "ca-nodes", to: "store", label: "JPA / Flyway" },
          { from: "ocsp", to: "store", label: "Redis Cache" },
        ],
      },
      fieldNotes: [
        {
          id: "pki-hsm",
          title: "Why bother with SoftHSM2 in dev?",
          body: "If your code assumes private keys are just `.pem` files sitting on disk, migrating to a real HSM later is a rewrite. Talking PKCS#11 through SoftHSM2 from day one keeps the awkward integration bugs visible early.",
        },
        {
          id: "pki-crl-ocsp",
          title: "Issuing a cert is the easy part",
          body: "Anyone can run an OpenSSL command once. The real engineering headache is revoking a compromised cert cleanly, keeping a dedicated OCSP node isolated from admin APIs, and hardening serial generation (CSPRNG), AKI/SKI extensions, and IDOR checks.",
        },
      ],
    },
  },
  {
    slug: "sootup-analysis-platform",
    number: "04",
    title: "SootUp Static & Taint Analysis Platform",
    shortTitle: "SootUp Platform",
    category: "AppSec · Static Analysis Tooling",
    type: "Spring Boot 3.3 · SootUp 1.3 · React 19 · Cytoscape.js",
    status: "Released",
    summary:
      "Full-stack Java bytecode and taint analysis workbench pairing a Spring Boot 3.3 + SootUp 1.3 backend (interprocedural taint propagation, Qilin call graphs, YAML rule catalogs) with a React 19 + Cytoscape.js graph explorer and signed pentest reporting.",
    cardSummary:
      "Traces interprocedural taint chains in Java bytecode using SootUp 1.3, Qilin call graphs, and a Cytoscape.js explorer with signed reports.",
    role: "Creator & Sole Developer",
    timeframe: "Jul 2026",
    tech: [
      "Java",
      "Spring Boot 3.3",
      "SootUp 1.3",
      "React 19",
      "Cytoscape.js",
      "Vite",
      "Tailwind CSS",
      "GitHub Actions",
    ],
    imageSrc: "/projects/sootup-analysis-platform.webp",
    imagePlaceholderLabel: "public/projects/sootup-analysis-platform.webp",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/jerubal/sootup-Resalts",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "Reading raw Jimple bytecode dumps and tracing multi-hop taint flows manually makes Java static security reviews slow and error-prone.",
        role:
          "Creator and sole developer across the Spring Boot + SootUp backend, React + Cytoscape.js explorer, and GitHub Actions CI gate.",
        result:
          "Published full-stack workbench with depth-bounded taint propagation, confidence badges, signed pentest reports, and automated CI gating.",
      },
      overview:
        "Built a web-based static security analysis platform around SootUp 1.3 so security engineers can run bytecode analysis jobs, explore call graphs and CFGs visually, trace interprocedural taint chains in Jimple, and generate cryptographically signed pentest reports from one dashboard.",
      challenge:
        "Turning raw SootUp bytecode graphs and multi-hop variable taint propagation into fast, interactive views with configurable source/sink/sanitizer rules and confidence scoring without burying analysts in unreadable Jimple dumps.",
      approach: [
        "Engineered an interprocedural variable-tracking taint propagation engine (`TaintPropagationEngine.java`, bounded at call depth 6) supporting YAML catalogs (`sources.yaml`, `sinks.yaml`, `sanitizers.yaml`, `policies.yaml`) plus runtime custom rules and confidence scoring.",
        "Integrated SootUp Qilin call-graph construction (`sootup.qilin`, `sootup.callgraph`) alongside policy evaluation, scanner orchestration, and JUnit tests.",
        "Built a React 19 + Vite + Tailwind CSS v4 frontend featuring interactive Cytoscape.js call-graph and CFG viewers, Jimple browser, taint-chain inspector with confidence badges, diff viewer, MobSF viewer, cross-reference explorer, and command palette.",
        "Added cryptographically signed pentest report generation with a signature-validation UI and a GitHub Actions CI gate (`sootup-gate.yml`, `ci-gate.js`) upgraded to JDK 21.",
      ],
      outcome:
        "Complete full-stack static analysis workbench published on GitHub with automated CI gate checks, signed reporting UI, and interactive graph exploration.",
      architecture: {
        caption:
          "Click any stage to trace bytecode from upload through SootUp taint analysis to interactive reporting.",
        nodes: [
          {
            id: "input",
            label: "Java / Bytecode",
            subtitle: "Analysis Job",
            plane: "edge",
            role: "Target Artifact",
            detail:
              "Submitted via REST API with policy selection and optional custom source, sink, and sanitizer rules.",
            x: 70,
            y: 155,
          },
          {
            id: "sootup",
            label: "SootUp & Qilin",
            subtitle: "CG & Jimple IR",
            plane: "inspection",
            role: "Graph Builder",
            detail:
              "Constructs JavaView, Jimple intermediate representations, control-flow graphs, and Qilin call graphs.",
            x: 375,
            y: 70,
          },
          {
            id: "taint",
            label: "Taint Engine",
            subtitle: "Depth ≤ 6",
            plane: "inspection",
            role: "Flow Propagation",
            detail:
              "Tracks variables interprocedurally against YAML source/sink/sanitizer catalogs with signature matching and confidence scoring.",
            x: 375,
            y: 240,
          },
          {
            id: "ui",
            label: "React + Cytoscape",
            subtitle: "Explorer UI",
            plane: "control",
            role: "Analyst Workbench",
            detail:
              "Visualizes call graphs, CFGs, taint chains, diffs, MobSF findings, and Jimple code in one browser interface.",
            x: 680,
            y: 70,
          },
          {
            id: "report",
            label: "Signed Reports",
            subtitle: "CI Gate Output",
            plane: "data",
            role: "Verification & Export",
            detail:
              "Generates cryptographically signed pentest reports with UI signature validation and CI pass/fail gating.",
            x: 680,
            y: 240,
          },
        ],
        edges: [
          { from: "input", to: "sootup", label: "Load IR" },
          { from: "sootup", to: "taint", label: "Call Graph" },
          { from: "sootup", to: "ui", label: "CFG / Jimple" },
          { from: "taint", to: "ui", label: "Taint Chains" },
          { from: "taint", to: "report", label: "Signed JSON" },
        ],
      },
      fieldNotes: [
        {
          id: "sootup-depth",
          title: "Bounding call depth keeps analysis practical",
          body: "Unbounded interprocedural taint walks explode on real apps. Capping propagation at depth 6 while ranking chains with confidence scoring keeps results fast enough for interactive triage and CI gating.",
        },
        {
          id: "sootup-ci-jdk21",
          title: "Build environments reveal hidden assumptions",
          body: "Getting the CI gate green caught a missing Maven wrapper and required bumping GitHub Actions to JDK 21 with explicit `MAVEN_OPTS` memory tuning so SootUp call-graph builds finish reliably.",
        },
      ],
    },
  },
  {
    slug: "rl-android-security-pipeline",
    number: "05",
    title: "RL-Driven Android Hybrid Security Pipeline",
    shortTitle: "Android Hybrid Pipeline",
    category: "Mobile Security · Automation",
    type: "Python · FastAPI · SQLite · MobSF · Frida · SootUp",
    status: "In progress",
    summary:
      "Automated Android security analysis orchestrator combining MobSF static analysis, Frida dynamic instrumentation, and SootUp call-graph vectorization inside an RL-driven workflow.",
    cardSummary:
      "Unifies MobSF, Frida, QARK, and SootUp outputs into a versioned FastAPI + SQLite state schema for hybrid Android analysis.",
    role: "Creator & Developer",
    timeframe: "2026 · Public Unification Module",
    tech: ["Python", "FastAPI", "SQLite", "MobSF", "Frida", "SootUp"],
    imageSrc: "/projects/rl-android-security-pipeline.webp",
    imagePlaceholderLabel: "public/projects/rl-android-security-pipeline.webp",
    links: [
      {
        label: "View Unification Module",
        href: "https://github.com/jerubal/Orch-sample",
        note: "Public repository contains the Multi-Tool Security Data Unification Module (FastAPI, SQLite, YAML rules, snapshots/deltas); the full RL training loop is not published yet.",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "MobSF, Frida, QARK, and SootUp emit incompatible formats, forcing analysts to reconcile static and runtime findings by hand.",
        role:
          "Creator and developer of the Python unification module and hybrid analysis design.",
        result:
          "Multi-tool unification API (FastAPI + SQLite + versioned StateSchema snapshots) public at jerubal/Orch-sample; full RL loop still in progress.",
      },
      overview:
        "Static analysis misses runtime tricks; dynamic instrumentation burns time clicking blindly. This pipeline unifies both worlds by letting a Reinforcement Learning workflow coordinate static findings, call-graph vectors, and live Frida hooks.",
      challenge:
        "Gluing three completely different toolchains—MobSF reports, SootUp static call graphs, and live Frida scripts—into one reproducible Python orchestration loop.",
      approach: [
        "Automated static APK inspection through MobSF to collect baseline metadata and manifest indicators.",
        "Extracted and vectorized program call graphs using SootUp to represent app structure numerically.",
        "Connected Frida dynamic hooks so runtime observations feed back into the Reinforcement Learning orchestration loop.",
      ],
      outcome:
        "The Multi-Tool Security Data Unification Module (FastAPI ingestion API, SQLite run tracking, idempotency keys, versioned StateSchema snapshots/deltas, and YAML mapping/filter rules) is public at jerubal/Orch-sample. The full RL agent loop is not yet published.",
      architecture: {
        caption:
          "Click any stage to see how static and dynamic signals feed the RL orchestrator.",
        nodes: [
          {
            id: "apk",
            label: "Target APK",
            subtitle: "Input Binary",
            plane: "edge",
            role: "Artifact",
            detail: "Android package submitted into the automated analysis queue.",
            x: 65,
            y: 120,
          },
          {
            id: "mobsf",
            label: "MobSF",
            subtitle: "Static Scan",
            plane: "inspection",
            role: "Static Baseline",
            detail:
              "Extracts permissions, components, and static findings without executing the APK.",
            x: 245,
            y: 55,
          },
          {
            id: "sootup",
            label: "SootUp",
            subtitle: "Call Graphs",
            plane: "inspection",
            role: "Graph Vectorization",
            detail:
              "Parses bytecode into call graphs and converts structural relationships into vector representations.",
            x: 245,
            y: 185,
          },
          {
            id: "rl",
            label: "RL Orchestrator",
            subtitle: "Python Loop",
            plane: "control",
            role: "Decision Layer",
            detail:
              "Coordinates static signals and dynamic hook feedback to guide the hybrid analysis flow.",
            x: 475,
            y: 120,
          },
          {
            id: "frida",
            label: "Frida Hooks",
            subtitle: "Dynamic Runtime",
            plane: "data",
            role: "Live Instrumentation",
            detail:
              "Observes real runtime behavior on the instrumented device/emulator to catch obfuscated calls.",
            x: 675,
            y: 120,
          },
        ],
        edges: [
          { from: "apk", to: "mobsf", label: "Static" },
          { from: "apk", to: "sootup", label: "Bytecode" },
          { from: "mobsf", to: "rl", label: "Indicators" },
          { from: "sootup", to: "rl", label: "Vectors" },
          { from: "rl", to: "frida", label: "Hook Plan" },
        ],
      },
      fieldNotes: [
        {
          id: "hybrid-why",
          title: "Static says 'maybe'; Frida says 'caught red-handed'",
          body: "Static scanners are fast and paranoid—they flag half a codebase. Dynamic hooking proves what actually runs, especially when strings are obfuscated or SSL pinning gets cheeky. Running them together saves you from drowning in false positives.",
        },
      ],
    },
  },
  {
    slug: "multi-translation-reading-platform",
    number: "06",
    title: "Ruth Multilingual Bible Platform",
    shortTitle: "My-Bible",
    category: "Full-Stack PWA · Next.js",
    type: "Next.js 14 · TypeScript · PostgreSQL · PWA",
    status: "Released",
    summary:
      "Full-canon multilingual reading PWA (66 books, 1,189 chapters, 30,810 verses verified) with parallel Amharic/English translations, Hebrew/Greek interlinear view, audio recitation, guided reading plans, scripture card generator, and PostgreSQL multi-device sync.",
    cardSummary:
      "Offline-capable Amharic/English reading PWA verified across all 66 books (30,810 verses) with interlinear view, audio, and Postgres sync.",
    role: "Full-Stack Developer",
    timeframe: "Aug 2026",
    tech: ["Next.js 14", "TypeScript", "React 18", "PostgreSQL", "Tailwind CSS", "PWA"],
    imageSrc: "/projects/multi-translation-reading-platform.webp",
    imagePlaceholderLabel: "public/projects/multi-translation-reading-platform.webp",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/jerubal/My-BIble",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "Multilingual scripture HTML archives contain inconsistent formatting and missing verses, breaking offline reading and parallel study.",
        role:
          "Full-stack developer building the Next.js 14 App Router UI, API routes, PostgreSQL sync, PWA caching, and verification scripts.",
        result:
          "Verified across all 66 books (1,189 chapters, 30,810 verses) with offline PWA support, interlinear view, audio, and multi-device sync.",
      },
      overview:
        "Built for focused, offline-capable study across Amharic and English translations. Audited across the entire 66-book canon (1,189 chapters, 30,810 verses) with fallback text parsing, parallel reading, morphology/cross-reference study tools, and multi-device sync backed by PostgreSQL.",
      challenge:
        "Guaranteeing 100% verse availability across multiple translations with different HTML source formats while keeping offline PWA caching, search, and multi-device PostgreSQL sync fast and reliable.",
      approach: [
        "Built Next.js 14 App Router pages and API routes (`/api/books`, `/api/verses`, `/api/search`, `/api/daily-verse`, `/api/user/sync`, `/api/db/health`, `/api/push/subscribe`) backed by PostgreSQL connection pooling (`pg`).",
        "Shipped parallel translation reader, Hebrew/Greek interlinear view, morphology and cross-reference modals, verse notes, saved bookmarks, and reading stats dashboard.",
        "Added PWA offline support (`public/sw.js`, `manifest.json`), audio recitation player, guided reading plans, scripture share-card generator, and automated canon verification scripts (`verify-all-66-books.js`).",
      ],
      outcome:
        "Published on GitHub with full 66-book canon verification across 1,189 chapters and 30,810 verses, offline PWA installability, and PostgreSQL sync endpoints.",
      fieldNotes: [
        {
          id: "pg-fts",
          title: "Postgres before reaching for a search cluster",
          body: "It's tempting to spin up Elasticsearch the moment a product says 'search.' For structured reading corpora, PostgreSQL indexing and connection pooling get you remarkably far with one less moving part to babysit.",
        },
        {
          id: "canon-verification",
          title: "Audit the full dataset, not just chapter one",
          body: "Parsing bugs hide in edge chapters of older HTML corpora. Writing a verification script across all 66 books (1,189 chapters, 30,810 verses) caught missing text fallbacks before readers ever hit them.",
        },
      ],
    },
  },
  {
    slug: "bilingual-secure-auth-app",
    number: "07",
    title: "Bilingual Secure Auth App (English & Amharic)",
    shortTitle: "Bilingual Auth App",
    category: "Mobile · Applied Cryptography",
    type: "Flutter · Dart · AES · SQFlite · Secure Storage",
    status: "Private",
    summary:
      "Offline-first Flutter authentication app featuring AES-encrypted local storage, SQFlite persistence, Flutter Secure Storage, and full English/Amharic UX.",
    cardSummary:
      "Offline-first English/Amharic Flutter auth app separating AES-encrypted SQFlite data from platform Secure Storage keys.",
    role: "Mobile Developer",
    timeframe: "Personal Mobile Build",
    tech: ["Flutter", "Dart", "AES Encryption", "SQFlite", "Flutter Secure Storage"],
    imageSrc: "/projects/bilingual-secure-auth-app.webp",
    imagePlaceholderLabel: "public/projects/bilingual-secure-auth-app.webp",
    links: [
      {
        label: "Not Public Yet",
        note: "Personal offline-first Flutter build — repository is not published publicly yet.",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "Many mobile auth demos assume constant internet access, English-only users, and plaintext local preferences.",
        role:
          "Sole mobile developer building the Flutter UI, AES/SQFlite layer, Secure Storage key handling, and Amharic/English localization.",
        result:
          "Working offline-first bilingual authentication build keeping keys separate from encrypted local data; repository is currently private.",
      },
      overview:
        "Many mobile auth demos assume constant connectivity and English-only users. This app focuses on offline-first local security with clean localization in both English and Amharic.",
      challenge:
        "Balancing AES-encrypted local database handling with platform keychain/keystore protection via Flutter Secure Storage while keeping Amharic script typography crisp and readable.",
      approach: [
        "Encrypted sensitive local records with AES before persisting inside SQFlite.",
        "Stored cryptographic keys and secrets through Flutter Secure Storage rather than plain preferences.",
        "Built complete bilingual English and Amharic UI flows designed for clarity without layout clipping.",
      ],
      outcome:
        "Working offline-first mobile authentication app demonstrating practical local data protection and bilingual design.",
      fieldNotes: [
        {
          id: "sharedprefs",
          title: "Friends don't let friends store secrets in SharedPreferences",
          body: "Open a rooted emulator or inspect an app backup and plaintext local storage spills everything in seconds. Separating encrypted data (SQFlite + AES) from key material (platform Secure Storage) is baseline hygiene.",
        },
      ],
    },
  },
  {
    slug: "grace-book-store",
    number: "08",
    title: "Grace Book Store Mobile App",
    shortTitle: "Grace Book Store",
    category: "Mobile · Flutter E-Commerce",
    type: "Flutter · Dart · Riverpod · SQFlite",
    status: "Released",
    summary:
      "Cross-platform Flutter bookstore and devotional app built with Riverpod state management, SQFlite persistence, catalog/cart/wishlist flows, personal library, localization, and simulated multi-method checkout.",
    cardSummary:
      "Flutter bookstore and devotional app with Riverpod state, SQFlite persistence, cart/wishlist flows, and simulated multi-method checkout.",
    role: "Mobile Developer",
    timeframe: "Jan 2026",
    tech: ["Flutter", "Dart", "Riverpod", "SQFlite", "SharedPreferences"],
    imageSrc: "/projects/grace-book-store.webp",
    imagePlaceholderLabel: "public/projects/grace-book-store.webp",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/jerubal/grace_book_store",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "Combining catalog browsing, cart, wishlist, personal library, devotionals, and localization in one app easily tangles UI and storage state.",
        role:
          "Mobile developer building the Flutter screens, Riverpod providers, SQFlite persistence, and seeded JSON catalogs.",
        result:
          "Published multi-screen Flutter storefront prototype on GitHub with cleanly isolated providers and simulated checkout flows.",
      },
      overview:
        "A Flutter mobile storefront and reading companion designed for Christian books and daily devotionals, combining reactive Riverpod providers with local SQFlite storage and bundled JSON seed catalogs.",
      challenge:
        "Coordinating cart, wishlist, catalog filtering, library access, authentication state, and locale switching cleanly across a dozen screens without tightly coupling UI widgets to persistence logic.",
      approach: [
        "Structured state management with `flutter_riverpod` providers for books, cart, wishlist, devotionals, locale, and global app state.",
        "Implemented local persistence via `sqflite` and `shared_preferences`, backed by bundled `books.json` and `devotionals.json` assets.",
        "Built dedicated screens for home, catalog, book details, cart, wishlist, personal library, devotionals, profile, and settings alongside auth, notification, and simulated checkout services (Telebirr, PayPal, Stripe).",
      ],
      outcome:
        "Published on GitHub as a multi-screen Flutter storefront and devotional app prototype. Payment processing is explicitly mocked in `payment_service.dart` for local demonstration.",
      fieldNotes: [
        {
          id: "grace-state-split",
          title: "Keeping cart, wishlist, and library as separate providers",
          body: "Splitting domain state into focused Riverpod providers keeps rebuilds cheap and prevents a checkout change from forcing the entire book catalog screen to re-render.",
        },
      ],
    },
  },
  {
    slug: "dailyverse",
    number: "09",
    title: "DailyVerse — Flutter Daily Scripture App",
    shortTitle: "DailyVerse",
    category: "Mobile · Flutter Utility",
    type: "Flutter · Dart · Material 3 · REST API",
    status: "Released",
    summary:
      "Minimal Material 3 Flutter app fetching a fresh daily Bible verse from the OurManna API with offline fallback, refined typography (Lora & Montserrat), and native one-tap verse sharing.",
    cardSummary:
      "Material 3 Flutter daily verse reader backed by the OurManna API with offline fallback and native one-tap sharing.",
    role: "Mobile Developer",
    timeframe: "Jan 2026",
    tech: ["Flutter", "Dart", "Material 3", "REST API", "share_plus"],
    imageSrc: "/projects/dailyverse.webp",
    imagePlaceholderLabel: "public/projects/dailyverse.webp",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/jerubal/dailyverse",
      },
    ],
    caseStudy: {
      tldr: {
        problem:
          "Lightweight daily reading apps often break down with blank error screens the moment mobile connectivity drops.",
        role:
          "Mobile developer handling the REST service, offline fallback logic, Material 3 typography, and native share sheet.",
        result:
          "Published minimal Flutter app displaying daily OurManna verses with instant Psalm 23:1 offline fallback and one-tap sharing.",
      },
      overview:
        "A lightweight single-purpose Flutter app focused on calm reading typography, instant daily verse loading from the OurManna JSON API, and effortless sharing.",
      challenge:
        "Ensuring the app never greets readers with an empty error state when connectivity drops while keeping visual polish high with minimal dependencies.",
      approach: [
        "Built `BibleService` to query OurManna's daily verse endpoint (`beta.ourmanna.com`) and gracefully fall back to `Psalm 23:1` when offline or on request failure.",
        "Styled the Material 3 reading screen using `google_fonts` (`Lora` and `Montserrat`) and organized code into `models/`, `services/`, and `screens/`.",
        "Integrated `share_plus` for native OS sharing sheets across messaging and social apps.",
      ],
      outcome:
        "Clean, published Flutter starter utility demonstrating REST fetching, graceful offline fallback, Material 3 typography, and native sharing.",
      fieldNotes: [
        {
          id: "dailyverse-fallback",
          title: "Never show a blank error card on first launch",
          body: "For a daily reading utility, a warm built-in fallback verse (`Psalm 23:1`) beats a red stack trace every single time someone opens the app without mobile data.",
        },
      ],
    },
  },
];

export const SELECTED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const ARCHIVE_PROJECTS = PROJECTS.filter((p) => !p.featured);

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "insa",
    role: "Cybersecurity & Software Development Intern",
    organization: "Information Network Security Administration (INSA)",
    period: "Mar 2026 – Apr 2026",
    type: "Experience",
    location: "Ethiopia",
    highlights: [
      "Rotated across PKI Operations, Secure System Development, and Cyber Audit divisions.",
      "Built backend and frontend components for a role-based X.509 PKI Certificate Management System (Spring Boot, React, Bouncy Castle, SoftHSM2, Keycloak).",
      "Deployed and troubleshot cross-platform mTLS client certificate authentication on Kali Linux (Nginx) and Windows Server (IIS).",
      "Delivered a technical talk on \"Digital Forensics Basics.\"",
    ],
    tags: [
      "PKI",
      "X.509",
      "mTLS",
      "Nginx",
      "Windows Server IIS",
      "Spring Boot",
      "React",
    ],
  },
  {
    id: "hacknow11",
    role: "Founder & Technical Writer",
    organization: "@hacknow11 (Student Cybersecurity Telegram Channel)",
    period: "2026 – Present",
    type: "Community",
    highlights: [
      "Runs an educational cybersecurity Telegram channel translating dense security topics into plain, witty posts.",
      "Breaks down red/blue teaming, honeypots, hashing & salting, social engineering, root detection, and SSL pinning for student builders.",
    ],
    tags: ["Technical Writing", "AppSec", "Red/Blue Team", "Mobile Security"],
  },
  {
    id: "mekelle-uni",
    role: "BSc in Software Engineering (5th Year, In Progress)",
    organization: "Mekelle University — School of Computing (EiT-M)",
    period: "In Progress",
    type: "Education",
    location: "Mekelle, Ethiopia",
    highlights: [
      "Final-year capstone: strictly server-side Layer 7 Web Application Firewall in Go with a Next.js control dashboard.",
    ],
    tags: ["Software Engineering", "Systems", "Capstone: Layer 7 WAF"],
  },
];

export const HERO_PROBES: SimulatedProbe[] = [
  {
    id: "clean-get",
    label: "Clean Request",
    method: "GET",
    path: "/projects/layer-7-waf",
    header: "Host: yirubal.dev · TLS 1.3",
    verdict: "ALLOW",
    statusCode: 200,
    ruleId: "PASS-000",
    plane: "Edge Proxy -> Upstream",
    reason: "Headers normalized, method allowed, zero suspicious signatures.",
    plainExplanation:
      "This looks like a normal visitor opening a project page. Nothing tries to trick the server, so it passes straight through.",
    latencyLabel: "simulated edge check",
  },
  {
    id: "mtls-check",
    label: "mTLS Handshake",
    method: "GET",
    path: "/pki/cert-status",
    header: "X-Client-Verify: PRESENT · EdDSA",
    verdict: "INSPECT",
    statusCode: 202,
    ruleId: "PKI-204",
    plane: "TLS Termination -> CRL/OCSP Check",
    reason:
      "Client certificate parsed; verifying revocation status before forwarding.",
    plainExplanation:
      "The visitor presented a client certificate to prove who they are. Before letting them in, the proxy pauses to make sure that certificate has not been revoked.",
    latencyLabel: "simulated policy check",
  },
  {
    id: "sqli-probe",
    label: "SQL Injection",
    method: "POST",
    path: "/login?user=admin'+OR+1=1--",
    header: "User-Agent: curl/8.x · Content-Type: form",
    verdict: "BLOCK",
    statusCode: 403,
    ruleId: "WAF-SQLI-101",
    plane: "Inspection Plane -> Dropped",
    reason:
      "Tautology pattern detected in query string before reaching upstream.",
    matchedPattern: "'+OR+1=1--",
    plainExplanation:
      "The attacker tried to sneak a database condition ('OR 1=1') into the login link so it would always evaluate as true and skip password checks. The firewall drops it at the door.",
    latencyLabel: "simulated rule match",
  },
  {
    id: "path-traversal",
    label: "Path Traversal",
    method: "GET",
    path: "/files?doc=../../etc/passwd",
    header: "Host: yirubal.dev · Accept: */*",
    verdict: "BLOCK",
    statusCode: 403,
    ruleId: "WAF-PATH-207",
    plane: "Inspection Plane -> Dropped",
    reason:
      "Directory escape sequence (../) detected after path normalization.",
    matchedPattern: "../../etc/passwd",
    plainExplanation:
      "Instead of asking for a normal file, the request uses '../' segments to climb out of the public folder and peek at private system files. Normalization catches it immediately and blocks it.",
    latencyLabel: "simulated rule match",
  },
  {
    id: "xss-probe",
    label: "XSS Script",
    method: "GET",
    path: "/search?q=<script>alert(1)</script>",
    header: "Host: yirubal.dev · Referer: unknown",
    verdict: "BLOCK",
    statusCode: 403,
    ruleId: "WAF-XSS-305",
    plane: "Inspection Plane -> Dropped",
    reason: "Executable HTML script tag found in query parameter.",
    matchedPattern: "<script>alert(1)</script>",
    plainExplanation:
      "The request hides runnable JavaScript inside a search query. If echoed back unescaped, it could execute inside another visitor's browser. The proxy strips and drops the request.",
    latencyLabel: "simulated rule match",
  },
];

export const WAF_BUILD_JOURNAL: BuildJournalEntry[] = [
  {
    id: "entry-proxy-vs-rasp",
    index: "LOG 01",
    tag: "Architecture",
    status: "Design Note",
    title: "Keeping inspection outside the application process",
    broke:
      "Embedding checks directly inside an app (RASP) ties security logic to a single language runtime and lets bad traffic reach app threads first.",
    fixed:
      "Placed a strictly server-side Go reverse proxy in front of the origin so incoming HTTP traffic is normalized and inspected before forwarding.",
    learned:
      "Separating the proxy from the upstream keeps protection language-agnostic and prevents noisy probes from consuming app resources.",
  },
  {
    id: "entry-dual-plane",
    index: "LOG 02",
    tag: "Control Plane",
    status: "Active",
    title: "Decoupling the Next.js dashboard from the hot path",
    broke:
      "Coupling policy UI calls and log rendering directly to request handling risks turning observability into a performance bottleneck.",
    fixed:
      "Split the design into a Go data plane for request forwarding/inspection and an out-of-band Next.js + TypeScript control plane for policies and verdicts.",
    learned:
      "Operators should be able to review verdicts and tweak rules without risking latency spikes or outages in proxy forwarding.",
  },
  {
    id: "entry-honest-benchmarks",
    index: "LOG 03",
    tag: "Testing",
    status: "Planned",
    title: "Holding off on benchmark numbers until real load tests run",
    broke:
      "Many student security write-ups publish synthetic '99.9% blocked' charts before testing against realistic traffic.",
    fixed:
      "Keeping the portfolio status explicitly 'In Progress' with no invented latency or block-rate graphs until repeatable load tests are finished.",
    learned:
      "Clear engineering status builds more trust with reviewers than decorative numbers that cannot be reproduced.",
  },
];

export function getRecruiterBrief(): string {
  return [
    `${PROFILE.displayName} (${PROFILE.alias}) — ${PROFILE.shortRole}`,
    `Location: ${PROFILE.location} (${PROFILE.timezoneLabel})`,
    `Focus: Full-stack web, mobile (Flutter), and security-minded systems engineering`,
    `Core Stack: Next.js, React, TypeScript, Go, Node.js, Spring Boot, Flutter, PostgreSQL, Docker, PKI/X.509, mTLS`,
    `Recent Experience: Cybersecurity & Software Development Intern @ INSA (Mar–Apr 2026)`,
    `Community: Founder & Technical Writer @hacknow11 (Student Cybersecurity Telegram Channel)`,
    `Education: BSc Software Engineering, Mekelle University (5th Year, In Progress)`,
    `Flagship Builds: Server-Side Layer 7 WAF (Go/Next.js) · NetStitch v0.3.0 (Python/SQLite WAL/Nmap/Burp Montoya) · PKI Issuing CA Portal (Java 21/Spring Boot/SoftHSM2/Nginx/Redis) · SootUp Static & Taint Analysis Platform (Spring Boot/SootUp 1.3/React 19/Cytoscape.js)`,
    `Email: ${PROFILE.email}`,
    `GitHub: ${PROFILE.githubUrl}`,
    `LinkedIn: ${PROFILE.linkedinUrl}`,
    `Telegram: ${PROFILE.telegramUrl}`,
  ].join("\n");
}
