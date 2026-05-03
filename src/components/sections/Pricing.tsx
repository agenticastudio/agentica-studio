"use client";

import { Kicker } from "@/components/ui/Kicker";
import { GlobalParticles } from "@/components/ui/GlobalParticles";
import { GridBackground } from "@/components/ui/GridBackground";
import { useReveal } from "@/hooks/useReveal";
import type { Copy } from "@/lib/copy";

type Props = {
  copy: Copy;
  pricingId: string;
  contactHref: string;
  ctaLabel: string;
};

export function Pricing({ copy, pricingId, contactHref, ctaLabel }: Props) {
  const { pricing } = copy.homepage;
  const titoloLines = pricing.titolo.split("\n");
  const { ref, visible } = useReveal<HTMLElement>(0.25);

  return (
    <section
      ref={ref}
      id={pricingId}
      className={`reveal-section relative overflow-hidden border-b ${visible ? "is-visible" : ""}`}
      style={{ borderColor: "var(--color-border)" }}
    >
      <GridBackground />
      <GlobalParticles count={17} />
      <div className="relative mx-auto max-w-[var(--container-page)] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Kicker>{pricing.kicker}</Kicker>
            <h2
              className="reveal-headline mt-6 font-mono font-medium leading-[1.05] tracking-[-0.03em]"
              style={{
                color: "var(--color-ink)",
                fontSize: "clamp(30px, 4vw, 52px)",
              }}
            >
              {titoloLines.map((line, i) => {
                const splitIdx = line.indexOf(" per ognuno.");
                return (
                  <span
                    key={i}
                    className="reveal-headline-line block"
                    style={{ "--reveal-i": i } as React.CSSProperties}
                  >
                    {splitIdx > 0 ? (
                      <>
                        {line.slice(0, splitIdx)}
                        <span className="md:hidden"><br />per ognuno.</span>
                        <span className="hidden md:inline"> per ognuno.</span>
                      </>
                    ) : line}
                  </span>
                );
              })}
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:flex md:flex-col md:justify-center">
            <p
              className="reveal-paragraph text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {pricing.intro}
            </p>
          </div>
        </div>

        <div
          className="reveal-stagger grid gap-px border-t border-l md:grid-cols-3"
          style={{
            marginTop: "var(--space-block)",
            borderColor: "var(--color-border)",
            perspective: "1000px",
          }}
        >
          {pricing.tiers.map((tier, i) => (
            <div key={tier.label} style={{ "--reveal-i": i } as React.CSSProperties}>
              <article
                className="group relative flex h-full flex-col gap-5 border-r border-b p-8 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-z-2 sm:p-10"
                style={{
                  borderColor: "var(--color-border)",
                  transformStyle: "preserve-3d",
                }}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    boxShadow:
                      "0 18px 40px -20px color-mix(in oklab, var(--color-accent) 30%, transparent), 0 4px 14px -8px rgba(0,0,0,0.4)",
                  }}
                />
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-full w-px scale-y-0 origin-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  style={{ backgroundColor: "var(--color-accent)" }}
                />
                <article
                  className="relative z-10 flex h-full flex-col gap-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:translateZ(8px)]"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <header className="flex items-baseline justify-between gap-3">
                    <p
                      className="font-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {tier.label}
                    </p>
                    <p
                      className="font-mono text-[10px] uppercase tracking-[0.12em]"
                      style={{ color: "var(--color-ink-subtle)" }}
                    >
                      0{i + 1}
                    </p>
                  </header>
                  <p
                    className="font-mono text-[12px] uppercase tracking-[0.08em]"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {tier.pages}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--color-ink-muted)" }}
                  >
                    {tier.descrizione}
                  </p>
                  <p
                    className="mt-auto pt-4 font-mono text-[11px] uppercase tracking-[0.1em]"
                    style={{ color: "color-mix(in oklab, var(--color-accent) 70%, transparent)" }}
                  >
                    <span className="mr-1.5">↳</span>
                    {pricing.tier_note}
                  </p>
                </article>
              </article>
            </div>
          ))}
        </div>

        <div className="reveal-paragraph mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.1em]"
              style={{ color: "var(--color-ink-subtle)" }}
            >
              <span className="mr-2" style={{ color: "var(--color-accent)" }}>↳</span>
              {pricing.footnote}
            </p>
            <a
              href={contactHref}
              className="cta-underline font-mono text-[12px] uppercase tracking-[0.12em]"
              style={{ color: "var(--color-ink)" }}
            >
              {ctaLabel} →
            </a>
          </div>
      </div>
    </section>
  );
}
