"use client";

import { useEffect, useState } from "react";

function formatUtc(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mm = String(date.getUTCMinutes()).padStart(2, "0");
  const ss = String(date.getUTCSeconds()).padStart(2, "0");
  return `${y}-${m}-${d} · UTC ${hh}:${mm}:${ss}`;
}

export function Timestamp() {
  const [now, setNow] = useState<string>("----------");

  useEffect(() => {
    const tick = () => setNow(formatUtc(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono tabular-nums" aria-label="Current UTC time">
      {now}
    </span>
  );
}
