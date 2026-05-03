"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";

type Props = {
  fromIso: string;
  prefix: string;
  unitSingular: string;
  unitPlural: string;
  delayMs?: number;
  durationMs?: number;
};

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function DaysCounter({ fromIso, prefix, unitSingular, unitPlural, delayMs = 0, durationMs = 1000 }: Props) {
  const [target, setTarget] = useState(0);
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    const fromDate = new Date(`${fromIso}T00:00:00Z`);
    const now = new Date();
    const days = Math.max(0, Math.floor((now.getTime() - fromDate.getTime()) / MS_PER_DAY));
    setTarget(days);
  }, [fromIso]);

  useEffect(() => {
    if (!inView || startedRef.current || target === 0) return;
    startedRef.current = true;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setCount(target);
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const start = performance.now();
      let raf = 0;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / durationMs);
        const eased = 1 - Math.pow(1 - p, 3);
        setCount(Math.floor(target * eased));
        if (p < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setCount(target);
        }
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, delayMs);

    return () => window.clearTimeout(timeoutId);
  }, [inView, target, delayMs, durationMs]);

  const unit = target === 1 ? unitSingular : unitPlural;

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      <span style={{ color: "var(--color-accent)" }}>
        {" "}{count}{" "}
      </span>
      {unit}
    </span>
  );
}
