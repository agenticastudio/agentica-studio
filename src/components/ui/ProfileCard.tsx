"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

type Row = {
  label: string;
  value: ReactNode;
  accent?: boolean;
  cursorBlink?: boolean;
};

type Props = {
  title: string;
  rows: Row[];
  caption?: string;
  className?: string;
};

const FLASH_DURATION_MS = 400;
const ROW_STAGGER_MS = 80;
const STATUS_EXTRA_MS = 100;
const PULSE_AFTER_BUFFER_MS = 120;

export function ProfileCard({ title, rows, caption, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [pulseOn, setPulseOn] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPulseOn(true);
      return;
    }
    const totalReveal = FLASH_DURATION_MS + rows.length * ROW_STAGGER_MS + STATUS_EXTRA_MS + PULSE_AFTER_BUFFER_MS;
    const id = window.setTimeout(() => setPulseOn(true), totalReveal);
    return () => window.clearTimeout(id);
  }, [inView, rows.length]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden border ${className ?? ""}`}
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
      }}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          border: "1px solid var(--color-accent)",
        }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: [0, 1, 0] } : { opacity: 0 }}
        transition={{ duration: FLASH_DURATION_MS / 1000, ease: "easeOut", times: [0, 0.5, 1] }}
      />

      <div
        className="flex items-center justify-between gap-3 border-b px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em]"
        style={{ borderColor: "var(--color-border)", color: "var(--color-ink-muted)" }}
      >
        <span className="flex items-center gap-2">
          <span className={`system-dot ${pulseOn ? "" : "idle"}`} aria-hidden />
          <span style={{ color: "var(--color-accent)" }}>{title}</span>
        </span>
        <span style={{ color: "var(--color-ink-subtle-on-surface)" }}>SYS · 01</span>
      </div>

      <dl style={{ borderColor: "var(--color-border)" }}>
        {rows.map((row, i) => {
          const baseDelay = (FLASH_DURATION_MS + i * ROW_STAGGER_MS) / 1000;
          const isStatus = row.cursorBlink === true;
          const rowDelay = isStatus ? baseDelay + STATUS_EXTRA_MS / 1000 : baseDelay;

          return (
            <motion.div
              key={row.label}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut", delay: rowDelay }}
              className="grid grid-cols-[120px_1fr] items-baseline gap-4 border-b px-4 py-3 last:border-b-0"
              style={{ borderColor: "var(--color-border)" }}
            >
              <dt
                className="font-mono text-[10px] uppercase tracking-[0.14em] pl-3 md:pl-0"
                style={{ color: "var(--color-ink-subtle-on-surface)" }}
              >
                {row.label}
              </dt>
              <dd
                className="flex items-baseline gap-1.5 font-mono text-[13px] leading-[1.5] tracking-[-0.01em] pr-4 md:pr-0 md:leading-normal"
                style={{
                  color: row.accent ? "var(--color-accent)" : "var(--color-ink)",
                }}
              >
                <span>{row.value}</span>
                {isStatus && <BlinkCursor active={inView} delay={rowDelay + 0.15} />}
              </dd>
            </motion.div>
          );
        })}
      </dl>

      {caption && (
        <p
          className="border-t px-4 py-3 font-mono text-[10px] uppercase tracking-[0.12em]"
          style={{ borderColor: "var(--color-border)", color: "var(--color-ink-subtle-on-surface)" }}
        >
          {caption}
        </p>
      )}
    </div>
  );
}

function BlinkCursor({ active, delay }: { active: boolean; delay: number }) {
  return (
    <motion.span
      aria-hidden
      initial={{ opacity: 0 }}
      animate={active ? { opacity: [0, 1, 0, 1] } : { opacity: 0 }}
      transition={{
        duration: 0.6,
        delay,
        times: [0, 0.2, 0.55, 1],
        ease: "linear",
      }}
      style={{ color: "var(--color-accent)", display: "inline-block", lineHeight: 1 }}
    >
      ▍
    </motion.span>
  );
}
