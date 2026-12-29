"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ClipboardCopy,
  FileDown,
  FolderGit2,
  Mail,
  Search,
  Send,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import { getRecruiterBrief, PROFILE, PROJECTS } from "@/data/profile";

interface CommandMenuContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const CommandMenuContext = createContext<CommandMenuContextValue | null>(null);

export function useCommandMenu() {
  const ctx = useContext(CommandMenuContext);
  if (!ctx) {
    throw new Error("useCommandMenu must be used within CommandMenuProvider");
  }
  return ctx;
}

type CommandGroup = "Navigate" | "Case Studies" | "Actions" | "Console";

interface CommandEntry {
  id: string;
  group: CommandGroup;
  label: string;
  hint?: string;
  keywords: string;
  kind:
    | "nav"
    | "project"
    | "brief"
    | "email"
    | "resume"
    | "github"
    | "telegram"
    | "shell";
  payload?: string;
}

const STATIC_COMMANDS: CommandEntry[] = [
  {
    id: "nav-home",
    group: "Navigate",
    label: "Home",
    hint: "/",
    keywords: "home top start hero portfolio",
    kind: "nav",
    payload: "/",
  },
  {
    id: "nav-projects",
    group: "Navigate",
    label: "All Projects",
    hint: "/projects",
    keywords: "projects archive builds list filter",
    kind: "nav",
    payload: "/projects",
  },
  {
    id: "nav-about",
    group: "Navigate",
    label: "About",
    hint: "#about",
    keywords: "about bio quick facts story",
    kind: "nav",
    payload: "/#about",
  },
  {
    id: "nav-experience",
    group: "Navigate",
    label: "Experience & Education",
    hint: "#experience",
    keywords: "experience insa education mekelle university hacknow11",
    kind: "nav",
    payload: "/#experience",
  },
  {
    id: "nav-waf-lab",
    group: "Navigate",
    label: "WAF Lab & Simulator",
    hint: "#waf-lab",
    keywords: "waf simulator attack journal demo",
    kind: "nav",
    payload: "/#waf-lab",
  },
  {
    id: "nav-resume",
    group: "Navigate",
    label: "CV / Resume",
    hint: "/resume",
    keywords: "cv resume curriculum vitae printable pdf view",
    kind: "nav",
    payload: "/resume",
  },
  {
    id: "nav-contact",
    group: "Navigate",
    label: "Contact",
    hint: "#contact",
    keywords: "contact hire email telegram linkedin github",
    kind: "nav",
    payload: "/#contact",
  },
  ...PROJECTS.map(
    (project): CommandEntry => ({
      id: `proj-${project.slug}`,
      group: "Case Studies",
      label: project.shortTitle,
      hint: project.status,
      keywords: `${project.title} ${project.slug} ${project.tech.join(" ")} ${project.category}`,
      kind: "project",
      payload: `/projects/${project.slug}`,
    })
  ),
  {
    id: "action-brief",
    group: "Actions",
    label: "Copy Recruiter Brief",
    hint: "clipboard",
    keywords: "copy summary recruiter brief bio stack links",
    kind: "brief",
  },
  {
    id: "action-email",
    group: "Actions",
    label: "Copy Email Address",
    hint: PROFILE.email,
    keywords: "email mail contact yirubal117",
    kind: "email",
  },
  {
    id: "action-resume",
    group: "Actions",
    label: "Download Resume PDF",
    hint: "resume.pdf",
    keywords: "cv resume pdf download",
    kind: "resume",
  },
  {
    id: "action-github",
    group: "Actions",
    label: "Open GitHub",
    hint: "jerubal",
    keywords: "github code repo jerubal",
    kind: "github",
  },
  {
    id: "action-telegram",
    group: "Actions",
    label: `Open ${PROFILE.telegramLabel}`,
    hint: "Telegram",
    keywords: "telegram hacknow11 channel contact",
    kind: "telegram",
  },
  {
    id: "cmd-whoami",
    group: "Console",
    label: "whoami",
    hint: "shell",
    keywords: "whoami bio about identity",
    kind: "shell",
    payload: "whoami",
  },
  {
    id: "cmd-inspect-waf",
    group: "Console",
    label: "inspect waf",
    hint: "shell",
    keywords: "inspect waf proxy architecture dual plane",
    kind: "shell",
    payload: "inspect waf",
  },
  {
    id: "cmd-ls",
    group: "Console",
    label: "ls projects",
    hint: "shell",
    keywords: "ls list projects",
    kind: "shell",
    payload: "ls projects",
  },
  {
    id: "cmd-hire",
    group: "Console",
    label: "sudo hire gedion",
    hint: "shell",
    keywords: "sudo hire contact job role",
    kind: "shell",
    payload: "sudo hire gedion",
  },
];

const GROUP_ORDER: CommandGroup[] = [
  "Navigate",
  "Case Studies",
  "Actions",
  "Console",
];

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Clipboard unavailable
  }
}

function renderEntryIcon(entry: CommandEntry) {
  switch (entry.kind) {
    case "nav":
      return (
        <ArrowUpRight className="h-4 w-4 text-fg-muted" aria-hidden="true" />
      );
    case "project":
      return (
        <ShieldCheck className="h-4 w-4 text-brand-text" aria-hidden="true" />
      );
    case "brief":
      return (
        <ClipboardCopy className="h-4 w-4 text-brand-text" aria-hidden="true" />
      );
    case "email":
      return <Mail className="h-4 w-4 text-fg-muted" aria-hidden="true" />;
    case "resume":
      return <FileDown className="h-4 w-4 text-fg-muted" aria-hidden="true" />;
    case "github":
      return <FolderGit2 className="h-4 w-4 text-fg-muted" aria-hidden="true" />;
    case "telegram":
      return <Send className="h-4 w-4 text-fg-muted" aria-hidden="true" />;
    case "shell":
      return <Terminal className="h-4 w-4 text-warn" aria-hidden="true" />;
  }
}

export function CommandMenuTrigger({ className = "" }: { className?: string }) {
  const { open } = useCommandMenu();
  return (
    <button
      type="button"
      onClick={open}
      aria-label="Open console command palette (Ctrl+K)"
      className={`inline-flex items-center gap-1.5 border border-line bg-panel px-2.5 py-1 text-xs font-medium tracking-[0.08em] text-fg-muted uppercase transition-colors hover:border-brand-text hover:text-fg ${className}`}
    >
      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Console</span>
      <kbd className="hidden border border-line bg-bg px-1 py-0.5 font-mono text-[10px] text-fg-muted sm:inline">
        Ctrl+K
      </kbd>
    </button>
  );
}

export function CommandMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [consoleLog, setConsoleLog] = useState<string[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const router = useRouter();

  const open = useCallback(() => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
    window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
  }, []);

  const toggle = useCallback(() => {
    if (isOpen) close();
    else open();
  }, [isOpen, open, close]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        close();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, toggle, close]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const runShellCommand = useCallback(
    (raw: string): boolean => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return false;

      if (cmd === "clear") {
        setConsoleLog(null);
        setQuery("");
        return true;
      }

      if (cmd === "help") {
        setConsoleLog([
          "$ help",
          "commands: whoami | ls projects | inspect waf | hacknow11 | cat resume | hire | clear",
          "tip: type any section or project name to jump directly.",
        ]);
        return true;
      }

      if (cmd === "whoami") {
        setConsoleLog([
          "$ whoami",
          `${PROFILE.displayName} (${PROFILE.alias}) — ${PROFILE.location}`,
          "Full-stack engineer, mobile dev, security builder. Interned across PKI, Secure Dev & Cyber Audit at INSA.",
        ]);
        return true;
      }

      if (cmd === "ls projects" || cmd === "ls") {
        setConsoleLog([
          "$ ls -1 /projects",
          ...PROJECTS.map((p) => `${p.number}  ${p.slug}  [${p.status}]`),
        ]);
        return true;
      }

      if (cmd === "inspect waf") {
        setConsoleLog([
          "$ inspect waf --plane dual",
          "edge: Go reverse proxy -> HTTP normalization",
          "inspection: strictly server-side Layer 7 engine (not RASP)",
          "control: Next.js + TypeScript dashboard out-of-band",
        ]);
        return true;
      }

      if (cmd === "hacknow11" || cmd === "@hacknow11") {
        setConsoleLog([
          "$ cat /community/hacknow11",
          "Student cybersecurity Telegram channel (@hacknow11).",
          "Plain, unscripted write-ups on red/blue teaming, honeypots, salting, root detection & SSL pinning.",
        ]);
        return true;
      }

      if (cmd === "cat resume" || cmd === "resume") {
        setConsoleLog([
          "$ cat /public/resume.pdf",
          "Opening resume.pdf (printable executive view at /resume).",
        ]);
        window.open(PROFILE.resumePath, "_blank", "noopener,noreferrer");
        return true;
      }

      if (
        cmd === "hire" ||
        cmd === "sudo hire" ||
        cmd === "sudo hire gedion"
      ) {
        setConsoleLog([
          "$ sudo hire gedion",
          `200 OK — authorization granted. Email copied: ${PROFILE.email}`,
          "Available for remote & on-site full-stack, mobile, and security-focused engineering roles.",
        ]);
        void copyText(PROFILE.email);
        showToast("Email copied to clipboard");
        return true;
      }

      return false;
    },
    [showToast]
  );

  function executeEntry(entry: CommandEntry) {
    switch (entry.kind) {
      case "nav":
      case "project":
        close();
        if (entry.payload) router.push(entry.payload);
        break;
      case "brief":
        void copyText(getRecruiterBrief());
        showToast("Recruiter brief copied");
        close();
        break;
      case "email":
        void copyText(PROFILE.email);
        showToast("Email copied to clipboard");
        close();
        break;
      case "resume":
        window.open(PROFILE.resumePath, "_blank", "noopener,noreferrer");
        close();
        break;
      case "github":
        window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
        close();
        break;
      case "telegram":
        window.open(PROFILE.telegramUrl, "_blank", "noopener,noreferrer");
        close();
        break;
      case "shell":
        if (entry.payload) runShellCommand(entry.payload);
        break;
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATIC_COMMANDS;
    return STATIC_COMMANDS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  const grouped = useMemo(
    () =>
      GROUP_ORDER.map((name) => ({
        name,
        entries: filtered.filter((item) => item.group === name),
      })).filter((g) => g.entries.length > 0),
    [filtered]
  );

  const safeActiveIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (runShellCommand(query)) return;
      const selected = filtered[safeActiveIndex];
      if (selected) executeEntry(selected);
    }
  }

  return (
    <CommandMenuContext.Provider value={{ isOpen, open, close, toggle }}>
      {children}

      <AnimatePresence>
        {isOpen ? (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] print:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Yirubal Console command menu"
          >
            <motion.button
              type="button"
              aria-label="Close command menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={close}
              className="fixed inset-0 bg-black/75 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex w-full max-w-xl flex-col overflow-hidden border border-line bg-panel shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-line bg-bg px-4 py-3.5">
                <Search
                  className="h-4 w-4 shrink-0 text-brand-text"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to a section, project, or type whoami / help..."
                  aria-label="Search commands"
                  className="w-full bg-transparent font-mono text-sm text-fg placeholder:text-fg-muted/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close console"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-line text-fg-muted transition-colors hover:border-brand-text hover:text-fg"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {consoleLog ? (
                <div className="border-b border-line bg-bg px-4 py-3 font-mono text-xs leading-relaxed">
                  {consoleLog.map((line, i) => (
                    <p
                      key={`${i}-${line}`}
                      className={i === 0 ? "text-brand-text" : "text-fg-muted"}
                    >
                      {line}
                    </p>
                  ))}
                  <button
                    type="button"
                    onClick={() => setConsoleLog(null)}
                    className="mt-2 text-xs text-fg-muted underline underline-offset-4 hover:text-fg"
                  >
                    clear output
                  </button>
                </div>
              ) : null}

              <div className="max-h-[55vh] overflow-y-auto p-2">
                {grouped.length === 0 ? (
                  <div className="px-3 py-8 text-center font-mono text-xs text-fg-muted">
                    No matching command. Try{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("help");
                        runShellCommand("help");
                      }}
                      className="text-brand-text underline underline-offset-4"
                    >
                      help
                    </button>{" "}
                    or{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setActiveIndex(0);
                      }}
                      className="text-fg underline underline-offset-4"
                    >
                      reset
                    </button>
                    .
                  </div>
                ) : (
                  grouped.map((group) => (
                    <div key={group.name} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-fg-muted uppercase">
                        {group.name}
                      </p>
                      <ul>
                        {group.entries.map((entry) => {
                          const flatIndex = filtered.indexOf(entry);
                          const isActive = flatIndex === safeActiveIndex;
                          return (
                            <li key={entry.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(flatIndex)}
                                onClick={() => executeEntry(entry)}
                                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition-colors ${
                                  isActive
                                    ? "bg-block-bg text-fg"
                                    : "text-fg-muted hover:bg-bg hover:text-fg"
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  {renderEntryIcon(entry)}
                                  <span className="truncate font-medium">
                                    {entry.label}
                                  </span>
                                </span>
                                {entry.hint ? (
                                  <span className="shrink-0 font-mono text-xs text-fg-muted">
                                    {entry.hint}
                                  </span>
                                ) : null}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-bg px-4 py-2 font-mono text-xs text-fg-muted">
                <span className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 bg-brand" />
                  CONSOLE
                </span>
                <span className="flex items-center gap-3">
                  <span>&uarr;&darr; move</span>
                  <span>&crarr; run</span>
                  <span>esc close</span>
                </span>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 border border-ok-line bg-ok-bg px-4 py-2 font-mono text-xs text-ok shadow-lg print:hidden"
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </CommandMenuContext.Provider>
  );
}
