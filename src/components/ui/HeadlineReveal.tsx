"use client";

import type { CSSProperties } from "react";

type Props = {
  lines: string[];
  className?: string;
  fontSize?: string;
  /** legacy props kept for compat — ignored, animation is CSS-driven */
  axis?: "x" | "y";
  axisFrom?: number;
  lineDuration?: number;
  lineStagger?: number;
  dotAfter?: number;
};

export function HeadlineReveal({ lines, className, fontSize }: Props) {
  return (
    <h2
      className={`reveal-headline font-mono font-medium leading-[1.05] tracking-[-0.03em] ${className ?? ""}`}
      style={{
        color: "var(--color-ink)",
        fontSize: fontSize ?? "clamp(30px, 4vw, 52px)",
      }}
    >
      {lines.map((line, i) => (
        <span
          key={`${line}-${i}`}
          className="reveal-headline-line flex items-center gap-3"
          style={{ "--reveal-i": i } as CSSProperties}
        >
          <span>{line}</span>
          <span
            aria-hidden
            className="inline-block rounded-full"
            style={{
              backgroundColor: "var(--color-accent)",
              width: "0.32em",
              height: "0.32em",
            }}
          />
        </span>
      ))}
    </h2>
  );
}
