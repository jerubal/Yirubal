"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  RotateCcw,
  SendHorizontal,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
} from "lucide-react";
import { HERO_PROBES, type SimulatedProbe } from "@/data/profile";

type PipelineStage = 0 | 1 | 2;

const STAGE_META = [
  { key: "ingress", index: "01", label: "Ingress" },
  { key: "inspect", index: "02", label: "Inspect" },
  { key: "verdict", index: "03", label: "Verdict" },
] as const;

const VERDICT_STYLES: Record<
  SimulatedProbe["verdict"],
  {
    text: string;
    border: string;
    bg: string;
    bar: string;
    label: string;
    Icon: typeof ShieldCheck;
  }
> = {
  ALLOW: {
    text: "text-ok",
    border: "border-ok-line",
    bg: "bg-ok-bg",
    bar: "bg-ok",
    label: "ALLOW",
    Icon: ShieldCheck,
  },
  INSPECT: {
    text: "text-warn",
    border: "border-warn-line",
    bg: "bg-warn-bg",
    bar: "bg-warn",
    label: "INSPECT",
    Icon: ShieldAlert,
  },
  BLOCK: {
    text: "text-brand-text",
    border: "border-block-line",
    bg: "bg-block-bg",
    bar: "bg-brand",
    label: "BLOCK",
    Icon: ShieldX,
  },
};

function evaluateCustomRequest(
  method: "GET" | "POST",
  rawInput: string
): SimulatedProbe {
  const cleaned = rawInput.trim() || "/";
  const path = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  const decoded = (() => {
    try {
      return decodeURIComponent(path);
    } catch {
      return path;
    }
  })();

  const rules: {
    regex: RegExp;
    ruleId: string;
    verdict: SimulatedProbe["verdict"];
    statusCode: number;
    plane: string;
    reason: string;
    plainExplanation: string;
  }[] = [
    {
      regex: /(\.\.\/|\.\.\\|\/etc\/passwd|\/windows\/system32|boot\.ini)/i,
      ruleId: "WAF-PATH-207",
      verdict: "BLOCK",
      statusCode: 403,
      plane: "Inspection Plane -> Dropped",
      reason: "Directory traversal pattern detected after normalization.",
      plainExplanation:
        "This input tries to escape the public web folder using path segments like '../' to read private server files. Normalization catches and drops it before routing.",
    },
    {
      regex:
        /(<script[\s>]|<\/script>|onerror\s*=|onload\s*=|javascript:|alert\s*\(|<svg[\s/])/i,
      ruleId: "WAF-XSS-305",
      verdict: "BLOCK",
      statusCode: 403,
      plane: "Inspection Plane -> Dropped",
      reason: "Executable HTML/JavaScript signature detected in request.",
      plainExplanation:
        "This input embeds runnable script markup. If echoed back unescaped, it could execute inside a visitor's browser, so the simulated firewall blocks it.",
    },
    {
      regex:
        /('\s*or\s+1\s*=\s*1|union\s+select|drop\s+table|insert\s+into|delete\s+from|;\s*--|'--|\b1=1\b)/i,
      ruleId: "WAF-SQLI-101",
      verdict: "BLOCK",
      statusCode: 403,
      plane: "Inspection Plane -> Dropped",
      reason: "SQL injection keyword or tautology pattern detected.",
      plainExplanation:
        "This input looks like a database query injection (such as 'OR 1=1' or 'UNION SELECT'). Blocking it at the edge prevents untrusted input from altering SQL logic.",
    },
    {
      regex:
        /(;\s*(cat|ls|id|whoami|nc|curl|wget)\b|\|\s*(whoami|cat|sh|bash)\b|\$\([^)]*\)|`[^`]+`)/i,
      ruleId: "WAF-CMD-402",
      verdict: "BLOCK",
      statusCode: 403,
      plane: "Inspection Plane -> Dropped",
      reason: "OS shell command chaining syntax detected.",
      plainExplanation:
        "This input uses shell operators like ';', '|', or '$()' that try to trick a backend into executing operating system commands.",
    },
    {
      regex:
        /(\/\.env|\/\.git|\/wp-admin|\/wp-login|\/phpinfo|\/\.htaccess|\/actuator\/env)/i,
      ruleId: "WAF-SENS-211",
      verdict: "BLOCK",
      statusCode: 403,
      plane: "Inspection Plane -> Dropped",
      reason: "Probe targeting a sensitive configuration or admin path.",
      plainExplanation:
        "Automated scanners frequently probe paths like '/.env' or '/.git' looking for leaked secrets. Denying them at the edge keeps scanners out of your app logs.",
    },
    {
      regex: /(\/pki|\/mtls|\/cert|\/admin|\/login)/i,
      ruleId: "PKI-204",
      verdict: "INSPECT",
      statusCode: 202,
      plane: "TLS Termination -> Extra Policy Check",
      reason: "Sensitive route matched; verifying auth/certificate state.",
      plainExplanation:
        "This looks like a legitimate path that protects sensitive actions (like login, admin, or certificate status). The proxy pauses to verify credentials or client certs before forwarding.",
    },
  ];

  for (const rule of rules) {
    const match = decoded.match(rule.regex) ?? path.match(rule.regex);
    if (match) {
      return {
        id: `custom-${method}-${path}`,
        label: "Custom Request",
        method,
        path,
        header: "Simulated client-side request · no real server contacted",
        verdict: rule.verdict,
        statusCode: rule.statusCode,
        ruleId: rule.ruleId,
        plane: rule.plane,
        reason: rule.reason,
        matchedPattern: match[0],
        plainExplanation: rule.plainExplanation,
        latencyLabel: "simulated custom check",
      };
    }
  }

  return {
    id: `custom-${method}-${path}`,
    label: "Custom Request",
    method,
    path,
    header: "Simulated client-side request · no real server contacted",
    verdict: "ALLOW",
    statusCode: 200,
    ruleId: "PASS-000",
    plane: "Edge Proxy -> Upstream",
    reason: "No suspicious signatures matched after normalization.",
    plainExplanation:
      "Nothing in this simulated request matches the firewall's blocked patterns, so it would pass cleanly through to the upstream app.",
    latencyLabel: "simulated custom check",
  };
}

function renderHighlightedPath(path: string, pattern?: string) {
  if (!pattern) return path;
  const idx = path.toLowerCase().indexOf(pattern.toLowerCase());
  if (idx === -1) return path;

  return (
    <>
      {path.slice(0, idx)}
      <mark className="bg-block-bg px-1 py-0.5 text-brand-text">
        {path.slice(idx, idx + pattern.length)}
      </mark>
      {path.slice(idx + pattern.length)}
    </>
  );
}

interface LogEntry {
  key: number;
  probe: SimulatedProbe;
}

export function WafSimulator() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeProbe, setActiveProbe] = useState<SimulatedProbe>(
    HERO_PROBES.find((p) => p.verdict === "BLOCK") ?? HERO_PROBES[0]
  );
  const [customMethod, setCustomMethod] = useState<"GET" | "POST">("GET");
  const [customInput, setCustomInput] = useState("");
  const [stage, setStage] = useState<PipelineStage>(2);
  const [isRunning, setIsRunning] = useState(false);
  const [log, setLog] = useState<LogEntry[]>([]);
  const logCounterRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const verdictMeta = VERDICT_STYLES[activeProbe.verdict];
  const VerdictIcon = verdictMeta.Icon;

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const appendLog = useCallback((entryProbe: SimulatedProbe) => {
    logCounterRef.current += 1;
    const key = logCounterRef.current;
    setLog((prev) => [{ key, probe: entryProbe }, ...prev].slice(0, 4));
  }, []);

  const executeProbe = useCallback(
    (target: SimulatedProbe) => {
      clearTimers();
      setActiveProbe(target);

      if (prefersReducedMotion) {
        setStage(2);
        setIsRunning(false);
        appendLog(target);
        return;
      }

      setStage(0);
      setIsRunning(true);

      const t1 = window.setTimeout(() => setStage(1), 220);
      const t2 = window.setTimeout(() => {
        setStage(2);
        setIsRunning(false);
        appendLog(target);
      }, 620);

      timersRef.current = [t1, t2];
    },
    [appendLog, clearTimers, prefersReducedMotion]
  );

  const runPreset = useCallback(
    (probeId: string) => {
      const target =
        HERO_PROBES.find((item) => item.id === probeId) ?? HERO_PROBES[0];
      executeProbe(target);
    },
    [executeProbe]
  );

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeProbe(evaluateCustomRequest(customMethod, customInput));
  };

  return (
    <div
      className="min-w-0 overflow-hidden border border-line bg-panel"
      aria-label="Simulated WAF attack and inspection demo"
    >
      {/* Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-bg px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 shrink-0 ${
                isRunning ? "bg-warn" : verdictMeta.bar
              }`}
              aria-hidden="true"
            />
            <span className="font-display text-lg tracking-wide text-fg uppercase">
              Attack my portfolio
            </span>
          </div>
          <p className="mt-0.5 text-xs text-fg-muted">
            Pick a sample HTTP request or type your own and watch the simulated
            WAF respond.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="border border-line bg-panel px-2.5 py-1 text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase">
            Simulated
          </span>
          <button
            type="button"
            onClick={() => executeProbe(activeProbe)}
            aria-label={`Replay ${activeProbe.label} inspection`}
            title="Replay pipeline"
            className="inline-flex h-8 w-8 items-center justify-center border border-line bg-panel text-fg-muted transition-colors hover:border-brand-text hover:text-fg"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        {/* Preset selector */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-text uppercase">
            Select request
          </p>
          <div
            role="group"
            aria-label="Sample HTTP requests and attacks"
            className="flex flex-wrap gap-2"
          >
            {HERO_PROBES.map((item) => {
              const active = item.id === activeProbe.id;
              const style = VERDICT_STYLES[item.verdict];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => runPreset(item.id)}
                  aria-pressed={active}
                  className={`inline-flex min-w-0 items-center gap-2 border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? `${style.border} ${style.bg} text-fg`
                      : "border-line bg-bg text-fg-muted hover:border-fg-muted hover:text-fg"
                  }`}
                >
                  <span className="text-fg">{item.label}</span>
                  <span className={`font-semibold tracking-wider ${style.text}`}>
                    {style.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom request challenge input */}
        <form
          onSubmit={handleCustomSubmit}
          className="space-y-2"
          aria-label="Test your own simulated HTTP request"
        >
          <label
            htmlFor="custom-waf-path"
            className="block text-xs font-semibold tracking-[0.18em] text-fg-muted uppercase"
          >
            Or try your own request
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="flex min-w-0 flex-1 border border-line bg-bg focus-within:border-brand-text">
              <select
                aria-label="HTTP method"
                value={customMethod}
                onChange={(e) =>
                  setCustomMethod(e.target.value as "GET" | "POST")
                }
                className="border-r border-line bg-panel px-3 py-2 text-xs font-semibold text-brand-text focus:outline-none"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
              </select>
              <input
                id="custom-waf-path"
                type="text"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="/search?q=hello  or  /.env"
                className="min-w-0 flex-1 bg-transparent px-3 py-2 font-mono text-sm text-fg placeholder:text-fg-muted/60 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 bg-brand px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-fg uppercase transition-opacity hover:opacity-90"
            >
              <span>Test</span>
              <SendHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="text-xs text-fg-muted">
            Client-side simulation only — no request leaves your browser.
          </p>
        </form>

        {/* Payload preview */}
        <div className="min-w-0 border border-line bg-bg px-4 py-3 font-mono text-xs sm:text-sm">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="shrink-0 font-semibold text-brand-text">
              {activeProbe.method}
            </span>
            <span className="min-w-0 break-all text-fg">
              {renderHighlightedPath(
                activeProbe.path,
                activeProbe.matchedPattern
              )}
            </span>
          </div>
          <p className="mt-1.5 break-words text-xs text-fg-muted">
            {activeProbe.header}
          </p>
        </div>

        {/* 3-stage pipeline */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3" aria-label="Pipeline progression">
          {STAGE_META.map((item, idx) => {
            const reached = stage >= idx;
            const isCurrent = stage === idx && isRunning;
            const isFinalStage = idx === 2 && stage === 2 && !isRunning;

            let nodeBorder = "border-line";
            let nodeBg = "bg-bg";
            let barClass = "bg-line";
            let stateText = "waiting";
            let stateColor = "text-fg-muted";

            if (isFinalStage) {
              nodeBorder = verdictMeta.border;
              nodeBg = verdictMeta.bg;
              barClass = verdictMeta.bar;
              stateText = `${activeProbe.statusCode} ${verdictMeta.label}`;
              stateColor = verdictMeta.text;
            } else if (isCurrent) {
              nodeBorder = "border-warn-line";
              nodeBg = "bg-warn-bg";
              barClass = "bg-warn";
              stateText = "active";
              stateColor = "text-warn";
            } else if (reached) {
              nodeBorder = "border-ok-line";
              nodeBg = "bg-ok-bg";
              barClass = "bg-ok";
              stateText = "checked";
              stateColor = "text-ok";
            }

            return (
              <div
                key={item.key}
                className={`min-w-0 border px-3 py-2.5 transition-colors duration-200 ${nodeBorder} ${nodeBg}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-xs text-fg-muted">
                    {item.index}
                  </span>
                  {idx < 2 ? (
                    <ArrowRight
                      className="hidden h-3 w-3 shrink-0 text-fg-muted sm:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <p className="mt-0.5 truncate text-xs font-semibold tracking-[0.08em] text-fg uppercase">
                  {item.label}
                </p>
                <p className={`mt-0.5 truncate font-mono text-xs font-semibold ${stateColor}`}>
                  {stateText}
                </p>
                <div className="mt-2 h-0.5 w-full overflow-hidden bg-line/60">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: reached ? 1 : 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformOrigin: "left" }}
                    className={`h-full w-full ${barClass}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Verdict */}
        <div
          className={`min-h-[150px] border p-4 transition-colors duration-200 sm:p-5 ${
            isRunning
              ? "border-line bg-bg"
              : `${verdictMeta.border} ${verdictMeta.bg}`
          }`}
          aria-live="polite"
          aria-atomic="true"
        >
          <AnimatePresence initial={false} mode="wait">
            {isRunning ? (
              <motion.div
                key="evaluating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
                className="flex min-h-[112px] flex-col justify-center gap-1.5"
              >
                <p className="font-mono text-xs font-semibold tracking-wider text-warn uppercase">
                  INSPECTING · Stage {STAGE_META[stage].index} (
                  {STAGE_META[stage].label})
                </p>
                <p className="text-base text-fg-muted">
                  Checking method, normalized path, and payload signatures.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={`${activeProbe.id}-${activeProbe.ruleId}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                className="space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${verdictMeta.text}`}
                  >
                    <VerdictIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {activeProbe.statusCode} {verdictMeta.label}
                    </span>
                  </span>
                  <span className="border border-line bg-bg px-2.5 py-0.5 font-mono text-xs font-medium text-fg">
                    {activeProbe.ruleId}
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase">
                    In plain words
                  </p>
                  <p className="text-base leading-relaxed text-fg">
                    {activeProbe.plainExplanation ?? activeProbe.reason}
                  </p>
                </div>

                <dl className="grid grid-cols-1 gap-2 border-t border-line/70 pt-3 font-mono text-xs sm:grid-cols-2">
                  <div className="min-w-0">
                    <dt className="text-fg-muted">Route</dt>
                    <dd className="mt-0.5 break-words text-fg">
                      {activeProbe.plane}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-fg-muted">
                      {activeProbe.matchedPattern ? "Matched pattern" : "Mode"}
                    </dt>
                    <dd className="mt-0.5 break-all text-fg">
                      {activeProbe.matchedPattern ?? activeProbe.latencyLabel}
                    </dd>
                  </div>
                </dl>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Session log */}
        {log.length > 0 ? (
          <div className="border border-line bg-bg p-4 font-mono text-xs">
            <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-fg-muted uppercase">
              Session firewall log
            </p>
            <ul className="space-y-1.5">
              {log.map((entry) => {
                const style = VERDICT_STYLES[entry.probe.verdict];
                return (
                  <li
                    key={entry.key}
                    className="flex items-center justify-between gap-3 text-fg-muted"
                  >
                    <span className="truncate">
                      <span className={`font-semibold ${style.text}`}>
                        {entry.probe.statusCode} {style.label}
                      </span>{" "}
                      <span className="text-fg">{entry.probe.path}</span>
                    </span>
                    <span className="shrink-0 text-fg-muted">
                      {entry.probe.ruleId}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
