"use client";

import { motion, useReducedMotion } from "motion/react";
import { Kicker } from "@/components/ui/Kicker";
import { GlobalParticles } from "@/components/ui/GlobalParticles";
import { GridBackground } from "@/components/ui/GridBackground";
import { useReveal } from "@/hooks/useReveal";
import type { Copy } from "@/lib/copy";

type Props = {
  copy: Copy;
  absenceId: string;
};

export function NoPortfolio({ copy, absenceId }: Props) {
  const { no_portfolio } = copy.homepage;
  const titoloLines = no_portfolio.titolo.split("\n");
  const paragraphs = no_portfolio.corpo.split("\n\n");
  const reduceMotion = useReducedMotion();
  const { ref, visible } = useReveal<HTMLElement>(0.15);

  return (
    <section
      ref={ref}
      id={absenceId}
      className={`reveal-section relative overflow-hidden border-b ${visible ? "is-visible" : ""}`}
      style={{ borderColor: "var(--color-border)" }}
    >
      <GridBackground />
      <GlobalParticles count={17} />
      <div className="relative mx-auto grid max-w-[var(--container-page)] gap-12 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-7" style={{ perspective: "400px" }}>
          <Kicker>{no_portfolio.kicker}</Kicker>
          <motion.h2
            className="reveal-headline mt-6 font-mono font-medium leading-[0.98] tracking-[-0.03em]"
            style={{
              color: "var(--color-ink)",
              fontSize: "clamp(48px, 7vw, 96px)",
              transformOrigin: "left center",
              willChange: reduceMotion ? "auto" : "transform",
            }}
            animate={reduceMotion ? undefined : { scale: [1, 1.002, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            {titoloLines.map((line, i) => (
              <span
                key={i}
                className="reveal-headline-line block"
                style={{ "--reveal-i": i } as React.CSSProperties}
              >
                {line}
              </span>
            ))}
          </motion.h2>
        </div>
        <div className="md:col-span-5">
          {paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="reveal-paragraph mb-5 text-base leading-relaxed sm:text-lg"
              style={{ color: i === 0 ? "var(--color-ink)" : "var(--color-ink-muted)" }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
