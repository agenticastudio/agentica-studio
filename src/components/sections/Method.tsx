"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Kicker } from "@/components/ui/Kicker";
import { HeadlineReveal } from "@/components/ui/HeadlineReveal";
import { GlobalParticles } from "@/components/ui/GlobalParticles";
import { GridBackground } from "@/components/ui/GridBackground";
import { useReveal } from "@/hooks/useReveal";
import type { Copy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";

type Props = {
  copy: Copy;
  processId: string;
  locale: Locale;
};

const STEP_STAGGER = 0.2;
const NUM_DURATION = 0.3;
const NAME_DURATION = 0.5;
const TEXT_DURATION = 0.4;
const NAME_AFTER_NUM = 0.4;
const TEXT_AFTER_NAME = 0.6;

const completionLine = {
  it: "$ processo completato — 4 fasi — 0 improvvisazioni",
  en: "$ process complete — 4 phases — 0 improvisation",
};

export function Method({ copy, processId, locale }: Props) {
  const { method } = copy.homepage;
  const titoloLines = method.titolo.split("\n");

  const stepsRef = useRef<HTMLOListElement>(null);
  const stepsInView = useInView(stepsRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();
  const { ref: sectionRef, visible } = useReveal<HTMLElement>(0.25);

  const totalRevealSeconds =
    (method.steps.length - 1) * STEP_STAGGER +
    NAME_AFTER_NUM +
    TEXT_AFTER_NAME +
    TEXT_DURATION;

  return (
    <section
      ref={sectionRef}
      id={processId}
      className={`reveal-section relative overflow-hidden border-b ${visible ? "is-visible" : ""}`}
      style={{ borderColor: "var(--color-border)" }}
    >
      <GridBackground />
      <GlobalParticles count={19} />

      <div className="relative mx-auto max-w-[var(--container-page)] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Kicker>{method.kicker}</Kicker>
            <div className="mt-6">
              <HeadlineReveal
                lines={titoloLines}
                fontSize="clamp(24px, 2.9vw, 40px)"
              />
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:flex md:flex-col md:justify-center">
            <p
              className="reveal-paragraph text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {method.intro}
            </p>
          </div>
        </div>

        <div className="relative" style={{ perspective: "1000px", marginTop: "var(--space-block)" }}>
          <div className="pointer-events-none absolute top-0 bottom-0 left-0 w-px overflow-hidden">
            <motion.span
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundColor: "color-mix(in oklab, var(--color-accent) 20%, transparent)",
                transformOrigin: "top center",
              }}
              initial={{ scaleY: 0 }}
              animate={stepsInView ? { scaleY: 1 } : { scaleY: 0 }}
              transition={{ duration: totalRevealSeconds, ease: [0.22, 1, 0.36, 1] }}
            />
            {stepsInView && !reduceMotion && (
              <motion.span
                aria-hidden
                className="absolute left-0 w-px"
                style={{
                  height: 60,
                  backgroundColor: "color-mix(in oklab, var(--color-accent) 80%, transparent)",
                }}
                initial={{ top: "-60px" }}
                animate={{ top: ["-60px", "100%"] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: totalRevealSeconds + 0.4,
                }}
              />
            )}
          </div>

          <ol
            ref={stepsRef}
            className="reveal-stagger border-y"
            style={{ borderColor: "var(--color-border)" }}
          >
            {method.steps.map((step, i) => {
              const baseDelay = i * STEP_STAGGER;
              const numDelay = baseDelay;
              const nameDelay = baseDelay + NAME_AFTER_NUM;
              const textDelay = baseDelay + NAME_AFTER_NUM + TEXT_AFTER_NAME;
              const isLast = i === method.steps.length - 1;

              return (
                <li
                  key={step.n}
                  className={`group relative ${isLast ? "" : "border-b"}`}
                  style={{ borderColor: "var(--color-border)", transformStyle: "preserve-3d", "--reveal-i": i } as React.CSSProperties}
                >
                  <article className="grid items-baseline gap-4 border-l-2 border-l-transparent px-6 py-8 transition-[border-color] duration-200 group-hover:border-l-[var(--color-accent)] sm:px-8 md:gap-8 md:px-10 md:py-10 md:[grid-template-columns:160px_200px_1fr]">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={stepsInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: NUM_DURATION, ease: "easeOut", delay: numDelay }}
                    >
                      <span
                        className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                        style={{ color: "var(--color-accent)" }}
                      >
                        Step {step.n}
                      </span>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={stepsInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
                      transition={{ duration: NAME_DURATION, ease: [0.22, 1, 0.36, 1], delay: nameDelay }}
                    >
                      <h3
                        className="font-mono text-2xl font-medium leading-tight tracking-[-0.02em] transition-transform duration-200 group-hover:translate-x-1 sm:text-3xl"
                        style={{ color: "var(--color-ink)" }}
                      >
                        {step.titolo}
                      </h3>
                    </motion.div>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={stepsInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: TEXT_DURATION, ease: "easeOut", delay: textDelay }}
                      style={{ color: "var(--color-ink-muted)" }}
                    >
                      <span className="text-base leading-relaxed">{step.descrizione}</span>
                    </motion.p>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-mono text-[11px] tracking-[0.04em]"
          style={{ color: "var(--color-accent)", marginTop: "var(--space-block)", marginBottom: 0 }}
        >
          {completionLine[locale]}
        </motion.p>
      </div>
    </section>
  );
}
