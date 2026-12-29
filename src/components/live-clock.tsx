"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/profile";

function formatEatTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function LiveClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatEatTime());
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted tabular-nums ${className}`}
      title="Local time in Mekelle, Ethiopia (East Africa Time, UTC+3)"
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full bg-brand"
        aria-hidden="true"
      />
      <span>{time ?? "--:--:--"}</span>
      <span className="text-fg-muted/80">EAT</span>
    </span>
  );
}
