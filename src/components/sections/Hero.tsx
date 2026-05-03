"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { ButtonPrimary } from "@/components/ui/ButtonPrimary";
import { TerminalConsole } from "@/components/ui/TerminalConsole";
import { PerspectiveGrid } from "@/components/ui/PerspectiveGrid";
import { GlobalParticles } from "@/components/ui/GlobalParticles";
import { GridBackground } from "@/components/ui/GridBackground";
import type { Copy } from "@/lib/copy";

type Props = {
  copy: Copy;
  heroId: string;
  locale: "it" | "en";
};

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i },
  }),
};

export function Hero({ copy, heroId }: Props) {
  const { hero } = copy.homepage;
  const lines = hero.headline.split("\n");
  const reduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reduceMotion) return;

    const handleMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(Math.max(-1, Math.min(1, x * 2)));
      mouseY.set(Math.max(-1, Math.min(1, y * 2)));
    };

    const handleLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id={heroId}
      className="relative overflow-hidden border-b"
      style={{ borderColor: "var(--color-border)" }}
    >
      <GridBackground />
      <PerspectiveGrid className="hidden md:block" opacity={0.05} />
      <GlobalParticles count={12} />

      <div className="relative mx-auto grid max-w-[var(--container-page)] gap-12 px-4 sm:px-6 md:grid-cols-12 md:items-center md:gap-10 lg:px-8">
        <div className="md:col-span-7 xl:pr-16">
          <motion.p
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]"
            style={{ color: "var(--color-ink-muted)" }}
          >
            <span
              className="inline-block h-[1px] w-10"
              style={{ backgroundColor: "var(--color-accent)" }}
            />
            {hero.kicker}
          </motion.p>

          <h1
            className="mt-8 font-mono font-medium leading-[1] tracking-[-0.035em]"
            style={{
              color: "var(--color-ink)",
              fontSize: "clamp(34px, 4.6vw, 64px)",
            }}
          >
            {lines.map((line, i) => (
              <motion.span
                key={`${line}-${i}`}
                custom={i + 1}
                initial="hidden"
                animate="show"
                variants={fadeUp}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            custom={lines.length + 2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-8 max-w-[560px] text-base leading-relaxed sm:text-[17px]"
            style={{ color: "var(--color-ink-muted)" }}
          >
            {hero.sottotitolo}
          </motion.p>

          <motion.div
            custom={lines.length + 3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <ButtonPrimary href={hero.cta_principale.link}>
              {hero.cta_principale.testo}
            </ButtonPrimary>
            <ButtonPrimary href={hero.cta_secondario.link} variant="ghost">
              {hero.cta_secondario.testo}
            </ButtonPrimary>
          </motion.div>
        </div>

        <motion.aside
          custom={lines.length + 4}
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="flex flex-col items-center md:col-span-5 md:col-start-8 md:items-end"
          style={{ gap: "var(--space-block)" }}
        >
          <TerminalConsole mouseX={mouseX} mouseY={mouseY} />
          <div
            className="grid w-full max-w-[420px] grid-cols-2 gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.1em]"
            style={{ color: "var(--color-ink-muted)" }}
          >
            <div>
              <p style={{ color: "var(--color-ink-subtle)" }}>STATUS</p>
              <p className="mt-1 flex items-center gap-2" style={{ color: "var(--color-ink)" }}>
                <span className="system-dot" aria-hidden />
                <span style={{ color: "var(--color-accent)" }}>OPEN</span>
              </p>
            </div>
            <div>
              <p style={{ color: "var(--color-ink-subtle)" }}>FOUNDED</p>
              <p className="mt-1" style={{ color: "var(--color-ink)" }}>
                2026 · APRIL
              </p>
            </div>
            <div>
              <p style={{ color: "var(--color-ink-subtle)" }}>CITY</p>
              <p className="mt-1" style={{ color: "var(--color-ink)" }}>
                Firenze, IT
              </p>
            </div>
            <div>
              <p style={{ color: "var(--color-ink-subtle)" }}>BUILDS</p>
              <p className="mt-1" style={{ color: "var(--color-ink)" }}>
                01 / 01
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
