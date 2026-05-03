"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const FRAGMENTS = [
  "tesi",
  "build",
  "deploy",
  "perception",
  "critic",
  "main.tsx",
  "globals.css",
  "git push",
  "aleksander@agentica",
  "useRef()",
  "next.config",
  "tailwind.config",
  "<motion.div>",
  "useEffect",
  "package.json",
  "prefers-reduced-motion",
  "process.env",
  "render()",
  "components/",
  "src/lib/copy",
  "design_system.json",
  "v0.1.0",
  "200ms",
  "ease-out",
  "scrollIntoView",
  "vercel deploy",
  "main",
  "1st build",
];

function rand(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return ((x % 1) + 1) % 1;
}

type Props = {
  count?: number;
  className?: string;
};

export function CodeParticles({ count = 26, className }: Props) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const text = FRAGMENTS[i % FRAGMENTS.length];
        const x = rand(i + 1) * 100;
        const y = rand(i + 7) * 100;
        const dx = (rand(i + 11) - 0.5) * 90;
        const dy = (rand(i + 17) - 0.5) * 90;
        const dur = 60 + rand(i + 23) * 20;
        const delay = rand(i + 31) * -30;
        return { text, x, y, dx, dy, dur, delay, key: i };
      }),
    [count],
  );

  if (!mounted || reduceMotion) return null;

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden opacity-[0.05] transition-opacity duration-700 group-hover:opacity-[0.12] ${className ?? ""}`}
    >
      {particles.map((p) => (
        <motion.span
          key={p.key}
          className="absolute font-mono text-[10px] whitespace-nowrap"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            color: "var(--color-ink)",
          }}
          animate={{ x: [0, p.dx, 0], y: [0, p.dy, 0] }}
          transition={{
            duration: p.dur,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        >
          {p.text}
        </motion.span>
      ))}
    </div>
  );
}
