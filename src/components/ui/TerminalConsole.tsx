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

const CODE_LINES = [
  'import { Hero } from "@/components"',
  'import { motion } from "motion/react"',
  'import type { NextPage } from "next"',
  "",
  "const Home: NextPage = () => {",
  "  const thesis = {",
  '    client: "agentica.studio",',
  '    tesi: "console attiva",',
  '    build: "v0.1.0",',
  '    status: "open"',
  "  }",
  "",
  "  return (",
  "    <motion.main",
  "      initial={{ opacity: 0 }}",
  "      animate={{ opacity: 1 }}",
  "    >",
  "      <Hero",
  "        claim={thesis.tesi}",
  '        founder="aleksander sincic"',
  '        city="firenze, it"',
  "        builds={01}",
  "      />",
  "    </motion.main>",
  "  )",
  "}",
  "",
  "export default Home",
];

const KEYWORDS = new Set([
  "import",
  "const",
  "return",
  "export",
  "default",
  "type",
  "from",
]);
const COMPONENTS = new Set(["Hero", "NextPage", "motion"]);
const PROPS = new Set(["claim", "founder", "city", "builds", "initial", "animate", "opacity"]);

const TYPE_SPEED = 70;
const LINE_PAUSE = 120;
const RESTART_PAUSE = 4200;

const BASE_ROT_X = 3;
const BASE_ROT_Y = 10;

type TokenKind = "keyword" | "component" | "string" | "comment" | "property" | "number" | "punct" | "text";

type Token = { text: string; kind: TokenKind };

function tokenize(line: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  while (i < line.length) {
    const rest = line.slice(i);

    const ws = rest.match(/^\s+/);
    if (ws) {
      out.push({ text: ws[0], kind: "text" });
      i += ws[0].length;
      continue;
    }
    const comment = rest.match(/^\/\/.*/);
    if (comment) {
      out.push({ text: comment[0], kind: "comment" });
      i += comment[0].length;
      continue;
    }
    const str = rest.match(/^"[^"]*"/);
    if (str) {
      out.push({ text: str[0], kind: "string" });
      i += str[0].length;
      continue;
    }
    const num = rest.match(/^\b\d+\b/);
    if (num) {
      out.push({ text: num[0], kind: "number" });
      i += num[0].length;
      continue;
    }
    const word = rest.match(/^[A-Za-z_$][\w$]*/);
    if (word) {
      const w = word[0];
      let kind: TokenKind = "text";
      if (KEYWORDS.has(w)) kind = "keyword";
      else if (COMPONENTS.has(w) || /^[A-Z]/.test(w)) kind = "component";
      else if (PROPS.has(w) && line[i + w.length] === ":") kind = "property";
      else if (PROPS.has(w) && line[i + w.length] === "=") kind = "property";
      else if (line[i + w.length] === ":") kind = "property";
      out.push({ text: w, kind });
      i += w.length;
      continue;
    }
    out.push({ text: rest[0], kind: "punct" });
    i += 1;
  }
  return out;
}

function colorFor(kind: TokenKind): string {
  switch (kind) {
    case "keyword":
      return "#C9A6FF";
    case "component":
      return "#88DAFF";
    case "string":
      return "#A8E26F";
    case "comment":
      return "var(--terminal-muted)";
    case "property":
      return "#ECB872";
    case "number":
      return "#FFA672";
    case "punct":
      return "var(--terminal-text-soft)";
    default:
      return "var(--terminal-text)";
  }
}

function renderTokens(tokens: Token[], limit?: number) {
  let used = 0;
  return tokens.flatMap((tok, idx) => {
    if (limit !== undefined && used >= limit) return [];
    const remaining = limit === undefined ? tok.text.length : Math.max(0, limit - used);
    const text = tok.text.slice(0, remaining);
    used += text.length;
    if (text.length === 0) return [];
    return [
      <span key={idx} style={{ color: colorFor(tok.kind) }}>
        {text}
      </span>,
    ];
  });
}

type Props = {
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
  className?: string;
};

export function TerminalConsole({ mouseX, mouseY, className }: Props) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [cursorOn, setCursorOn] = useState(true);
  const cancelRef = useRef(false);

  useEffect(() => setMounted(true), []);

  const fallbackX = useMotionValue(0);
  const fallbackY = useMotionValue(0);
  const mx = mouseX ?? fallbackX;
  const my = mouseY ?? fallbackY;

  const tiltY = useTransform(mx, [-1, 1], [-3, 3]);
  const tiltX = useTransform(my, [-1, 1], [-1.5, 1.5]);
  const sx = useSpring(tiltX, { stiffness: 50, damping: 35 });
  const sy = useSpring(tiltY, { stiffness: 50, damping: 35 });

  const rotX = useTransform(sx, (v) => v + BASE_ROT_X);
  const rotY = useTransform(sy, (v) => v + BASE_ROT_Y);
  const transform = useMotionTemplate`rotateX(${rotX}deg) rotateY(${rotY}deg)`;

  useEffect(() => {
    if (reduceMotion) {
      setLineIdx(CODE_LINES.length);
      setCharIdx(0);
      setDone(true);
      return;
    }

    cancelRef.current = false;
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    const run = async () => {
      while (!cancelRef.current) {
        setLineIdx(0);
        setCharIdx(0);
        setDone(false);
        for (let l = 0; l < CODE_LINES.length; l++) {
          if (cancelRef.current) return;
          const line = CODE_LINES[l];
          for (let c = 0; c <= line.length; c++) {
            if (cancelRef.current) return;
            setLineIdx(l);
            setCharIdx(c);
            if (c < line.length) await wait(TYPE_SPEED);
          }
          await wait(LINE_PAUSE);
        }
        setLineIdx(CODE_LINES.length);
        setCharIdx(0);
        setDone(true);
        await wait(RESTART_PAUSE);
      }
    };
    run();
    return () => {
      cancelRef.current = true;
    };
  }, [reduceMotion]);

  useEffect(() => {
    const id = window.setInterval(() => setCursorOn((c) => !c), 500);
    return () => window.clearInterval(id);
  }, []);

  const tokens = CODE_LINES.map((line) => tokenize(line));
  const cursorVisible = !reduceMotion && cursorOn;
  const ln = Math.min(CODE_LINES.length, lineIdx + (done ? 0 : 1));
  const col = done ? 0 : charIdx + 1;

  return (
    <div
      className={`terminal-shell ${className ?? ""}`}
      style={{
        perspective: "1200px",
        width: "100%",
        maxWidth: 520,
      }}
    >
      <motion.div
        animate={!reduceMotion ? { y: [0, -8, 0] } : undefined}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ width: "100%" }}
      >
        <motion.div
          className="terminal-frame"
          style={{
            transform:
              mounted && !reduceMotion
                ? transform
                : `rotateX(${BASE_ROT_X}deg) rotateY(${BASE_ROT_Y}deg)`,
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
          }}
        >
          <div className="terminal-topbar">
            <div className="terminal-dots">
              <span className="terminal-dot" style={{ backgroundColor: "#FF5F57" }} />
              <span className="terminal-dot" style={{ backgroundColor: "#FFBD2E" }} />
              <span className="terminal-dot" style={{ backgroundColor: "#28CA42" }} />
            </div>
            <span className="terminal-title">aleksander@agentica: ~/studio</span>
            <span className="terminal-shell-name">zsh</span>
          </div>

          <div className="terminal-body">
            {tokens.map((lineTokens, l) => {
              const isCurrent = l === lineIdx && !done;
              const isPast = l < lineIdx || done;
              if (!isCurrent && !isPast) {
                return (
                  <div key={l} className="terminal-line" aria-hidden>
                    &nbsp;
                  </div>
                );
              }
              const limit = isCurrent ? charIdx : undefined;
              return (
                <div key={l} className="terminal-line">
                  {renderTokens(lineTokens, limit)}
                  {isCurrent && cursorVisible && <span className="terminal-cursor" aria-hidden />}
                  {!isCurrent && !isPast && <>&nbsp;</>}
                </div>
              );
            })}
            {done && cursorVisible && (
              <div className="terminal-line">
                <span className="terminal-cursor" aria-hidden />
              </div>
            )}
          </div>

          <div className="terminal-statusbar">
            <span className="terminal-status-left">
              <span className="terminal-status-dot" /> typescript
            </span>
            <span className="terminal-status-center">utf-8</span>
            <span className="terminal-status-right">
              ln {ln || 1}, col {col || 1}
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
