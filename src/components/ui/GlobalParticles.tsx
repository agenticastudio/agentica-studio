"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const FRAGMENTS = [
  "tesi",
  "build()",
  "deploy",
  "perception",
  "critic",
  "main.tsx",
  "globals.css",
  "git push",
  "aleksander@agentica",
  "v0.1.0",
  "npm run dev",
  "next build",
  "const",
  "return",
  "export",
  "import",
  "useEffect",
  "useState",
  "async",
  "await",
  "fetch()",
  "tailwind",
  "motion",
  "lenis",
  ".map()",
  "<Hero/>",
  "layout.tsx",
  "page.tsx",
  "git commit",
  "vercel --prod",
  "lighthouse",
  "WCAG AA",
  "LCP < 2s",
  "thesis.md",
];

const PARTICLE_COLOR = "#9ECE6A";

function rand(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return ((x % 1) + 1) % 1;
}

function pickTier(i: number): "40" | "35" | "25" {
  const r = rand(i * 17 + 3);
  if (r < 0.4) return "40";
  if (r < 0.75) return "35";
  return "25";
}

type Props = {
  count?: number;
  className?: string;
  repulse?: boolean;
};

export function GlobalParticles({ count = 32, className, repulse = true }: Props) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const text = FRAGMENTS[Math.floor(rand(i * 3 + 1) * FRAGMENTS.length)];
        const x = rand(i + 1) * 100;
        const y = rand(i + 7) * 100;
        const dx = (rand(i + 11) - 0.5) * 90;
        const dy = (rand(i + 17) - 0.5) * 90;
        const dur = 60 + rand(i + 23) * 20;
        const delay = rand(i + 31) * -30;
        const fontSize = 8 + Math.floor(rand(i + 37) * 6);
        const tier = pickTier(i);
        return { text, x, y, dx, dy, dur, delay, fontSize, tier, key: i };
      }),
    [count],
  );

  useEffect(() => {
    if (!mounted || reduceMotion || !repulse) return;
    const el = containerRef.current;
    if (!el) return;

    const handle = (event: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const inside =
        event.clientX >= r.left &&
        event.clientX <= r.right &&
        event.clientY >= r.top &&
        event.clientY <= r.bottom;
      if (!inside) {
        el.style.removeProperty("--px");
        el.style.removeProperty("--py");
        return;
      }
      el.style.setProperty("--px", `${event.clientX - r.left}px`);
      el.style.setProperty("--py", `${event.clientY - r.top}px`);
    };

    window.addEventListener("mousemove", handle, { passive: true });
    return () => window.removeEventListener("mousemove", handle);
  }, [mounted, reduceMotion, repulse]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      role="presentation"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
    >
      {particles.map((p) =>
        reduceMotion ? (
          <span
            key={p.key}
            data-particle={p.tier}
            className="absolute font-mono whitespace-nowrap"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              color: PARTICLE_COLOR,
              fontSize: `${p.fontSize}px`,
            }}
          >
            {p.text}
          </span>
        ) : (
          <motion.span
            key={p.key}
            data-particle={p.tier}
            className="absolute font-mono whitespace-nowrap"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              color: PARTICLE_COLOR,
              fontSize: `${p.fontSize}px`,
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
        ),
      )}
    </div>
  );
}
