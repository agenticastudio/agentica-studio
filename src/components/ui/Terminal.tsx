"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

type TerminalLine = {
  prompt?: string;
  text: string;
  status?: "ok" | "info" | "muted";
  delay?: number;
};

type Props = {
  lines: TerminalLine[];
  title?: string;
  className?: string;
  loop?: boolean;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
};

const TYPE_SPEED_MS = 14;
const LINE_PAUSE_MS = 220;
const BASE_ROT_X = 2;
const BASE_ROT_Y = -1;

export function Terminal({
  lines,
  title = "aleksander@agentica:~",
  className,
  loop = false,
  mouseX,
  mouseY,
}: Props) {
  const [rendered, setRendered] = useState<TerminalLine[]>([]);
  const [partial, setPartial] = useState("");
  const [done, setDone] = useState(false);
  const [cursorOn, setCursorOn] = useState(true);
  const [mounted, setMounted] = useState(false);
  const aliveRef = useRef(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const mx = mouseX ?? fallbackX;
  const my = mouseY ?? fallbackY;

  const tiltY = useTransform(mx, [-1, 1], [3, -3]);
  const tiltX = useTransform(my, [-1, 1], [-2, 2]);
  const sx = useSpring(tiltX, { stiffness: 200, damping: 30 });
  const sy = useSpring(tiltY, { stiffness: 200, damping: 30 });

  const rotX = useTransform(sx, (v) => v + BASE_ROT_X);
  const rotY = useTransform(sy, (v) => v + BASE_ROT_Y);
  const transform = useMotionTemplate`perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;

  useEffect(() => {
    aliveRef.current = true;
    if (reduceMotion) {
      setRendered(lines);
      setDone(true);
      return;
    }

    let cancelled = false;
    const run = async () => {
      while (!cancelled) {
        setRendered([]);
        setPartial("");
        setDone(false);

        for (let i = 0; i < lines.length; i++) {
          if (cancelled) return;
          const line = lines[i];
          if (line.delay) {
            await wait(line.delay);
          }
          for (let j = 1; j <= line.text.length; j++) {
            if (cancelled) return;
            setPartial(line.text.slice(0, j));
            await wait(TYPE_SPEED_MS);
          }
          if (cancelled) return;
          setRendered((prev) => [...prev, line]);
          setPartial("");
          await wait(LINE_PAUSE_MS);
        }
        setDone(true);
        if (!loop) return;
        await wait(2400);
      }
    };
    run();
    return () => {
      cancelled = true;
      aliveRef.current = false;
    };
  }, [lines, loop, reduceMotion]);

  useEffect(() => {
    const id = window.setInterval(() => setCursorOn((c) => !c), 520);
    return () => window.clearInterval(id);
  }, []);

  return (
    <motion.div
      className={`relative overflow-hidden border font-mono text-[12px] leading-relaxed ${className ?? ""}`}
      style={{
        backgroundColor: "var(--color-surface)",
        borderColor: "var(--color-border)",
        transformStyle: "preserve-3d",
        ...(mounted
          ? {
              transform: reduceMotion
                ? `perspective(800px) rotateX(${BASE_ROT_X}deg) rotateY(${BASE_ROT_Y}deg)`
                : transform,
            }
          : {}),
      }}
      role="img"
      aria-label="System boot sequence"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in oklab, var(--color-accent) 4%, transparent), transparent 70%)",
        }}
      />

      <div
        aria-hidden
        className="terminal-scanlines pointer-events-none absolute inset-0"
      />

      <div
        className="relative flex items-center gap-2 border-b px-4 py-2.5 sm:px-3 sm:py-2"
        style={{ borderColor: "var(--color-border)" }}
      >
        <span className="flex gap-1.5">
          <span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--color-ink-subtle)" }} />
          <span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--color-ink-subtle)" }} />
          <span className="size-1.5 rounded-full" style={{ backgroundColor: "var(--color-accent)" }} />
        </span>
        <span
          className="ml-2 text-[10px] uppercase tracking-[0.12em]"
          style={{ color: "var(--color-ink-subtle)" }}
        >
          {title}
        </span>
      </div>

      <div className="relative min-h-[180px] px-5 py-5 sm:px-4 sm:py-4">
        {rendered.map((line, i) => (
          <Line key={i} line={line} />
        ))}
        {!done && partial.length > 0 && (
          <Line
            line={{
              prompt: lines[rendered.length]?.prompt,
              text: partial,
              status: lines[rendered.length]?.status,
            }}
            typing
            cursorOn={cursorOn}
          />
        )}
        {done && (
          <div className="flex items-center gap-2" style={{ color: "var(--color-ink-muted)" }}>
            <span style={{ color: "var(--color-accent)" }}>$</span>
            <span aria-hidden style={{ opacity: cursorOn ? 1 : 0, color: "var(--color-accent)" }}>
              ▍
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function Line({ line, typing = false, cursorOn = false }: { line: TerminalLine; typing?: boolean; cursorOn?: boolean }) {
  const statusColor =
    line.status === "ok"
      ? "var(--color-accent)"
      : line.status === "info"
        ? "var(--color-ink)"
        : "var(--color-ink-muted)";

  return (
    <div className="flex items-baseline gap-2 whitespace-pre-wrap break-words">
      {line.prompt && <span style={{ color: "var(--color-accent)" }}>{line.prompt}</span>}
      <span style={{ color: statusColor }}>
        {line.text}
        {typing && (
          <span aria-hidden style={{ opacity: cursorOn ? 1 : 0, color: "var(--color-accent)" }}>
            ▍
          </span>
        )}
      </span>
    </div>
  );
}

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
