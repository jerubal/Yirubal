export interface EditorialProject {
  number: string;
  title: string;
  type: string;
  status: "Released" | "In progress";
  imageSrc: string;
  imagePlaceholderLabel: string;
  href?: string;
  linkLabel: string;
}

export const PROFILE = {
  topBarLeft: "Full-stack developer",
  topBarRight: "Open to work",
  greeting: "Hello, I'm",
  firstName: "GEDION",
  lastName: "ASCHALEW",
  displayName: "Gedion Aschalew",
  alias: "Yirubal",
  role: "Full-Stack Engineer · Mobile Dev · Security Builder",
  intro:
    "5th-year Software Engineering student building fast web and mobile systems with a security-first mindset.",
  location: "Mekelle, Ethiopia",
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
} as const;

export const HERO_STATS = [
  { value: "INSA", label: "Internship · Mar–Apr 2026" },
  { value: "v0.3.0", label: "NetStitch release" },
  { value: "5th year", label: "Software Engineering" },
] as const;

export const SELECTED_PROJECTS: EditorialProject[] = [
  {
    number: "01",
    title: "Layer 7 WAF",
    type: "Go · Next.js · In progress (Private)",
    status: "In progress",
    imageSrc: "/projects/waf.webp",
    imagePlaceholderLabel: "public/projects/waf.webp",
    linkLabel: "Private repo",
  },
  {
    number: "02",
    title: "NetStitch",
    type: "Python · Burp Montoya · v0.3.0",
    status: "Released",
    imageSrc: "/projects/netstitch.webp",
    imagePlaceholderLabel: "public/projects/netstitch.webp",
    href: "https://github.com/jerubal/Yirubal-s-Firewall",
    linkLabel: "View on GitHub",
  },
  {
    number: "03",
    title: "PKI CA Portal",
    type: "Java 21 · Spring Boot · SoftHSM2",
    status: "Released",
    imageSrc: "/projects/pki-ca.webp",
    imagePlaceholderLabel: "public/projects/pki-ca.webp",
    href: "https://github.com/jerubal/New-Project",
    linkLabel: "View on GitHub",
  },
];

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
] as const;

export const SKILLS = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Flutter",
  "Dart",
  "Go",
  "Node.js",
  "Spring Boot",
  "Python",
  "PostgreSQL",
  "MariaDB",
  "Redis",
  "SQLite",
  "PKI / X.509",
  "SoftHSM2",
  "mTLS",
  "Burp Suite",
  "Nmap",
  "Docker",
  "Nginx",
  "Linux (Kali)",
  "GitHub Actions",
] as const;

export const WORK_PROCESS = [
  {
    number: "01",
    title: "Understand",
    description: "Clarify goals, threat surface, scope, and constraints before writing code.",
    icon: "compass",
  },
  {
    number: "02",
    title: "Design",
    description: "Separate data and control planes, define clear APIs, and map edge cases.",
    icon: "pen",
  },
  {
    number: "03",
    title: "Build",
    description: "Implement clean, typed software with fail-closed security defaults.",
    icon: "code",
  },
  {
    number: "04",
    title: "Test",
    description: "Verify behavior with unit tests, CI checks, and realistic lab runs.",
    icon: "shield",
  },
  {
    number: "05",
    title: "Ship",
    description: "Tag clean releases, document usage plainly, and refine from feedback.",
    icon: "send",
  },
] as const;
