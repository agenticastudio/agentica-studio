"use client";

import { Kicker } from "@/components/ui/Kicker";
import { ButtonPrimary } from "@/components/ui/ButtonPrimary";
import { GlobalParticles } from "@/components/ui/GlobalParticles";
import { GridBackground } from "@/components/ui/GridBackground";
import { useReveal } from "@/hooks/useReveal";
import type { Copy } from "@/lib/copy";

type Props = {
  copy: Copy;
  contactId: string;
};

export function Contact({ copy, contactId }: Props) {
  const { contact } = copy.homepage;
  const { ref, visible } = useReveal<HTMLElement>(0.25);

  return (
    <section
      ref={ref}
      id={contactId}
      className={`reveal-section relative overflow-hidden ${visible ? "is-visible" : ""}`}
    >
      <GridBackground fade={false} />
      <GlobalParticles count={17} />
      <div className="relative mx-auto grid max-w-[var(--container-page)] gap-16 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-7">
          <Kicker>{contact.kicker}</Kicker>
          <h2
            className="reveal-headline mt-6 font-mono font-medium leading-[0.95] tracking-[-0.04em]"
            style={{
              color: "var(--color-ink)",
              fontSize: "clamp(56px, 9vw, 144px)",
            }}
          >
            <span
              className="reveal-headline-line block"
              style={{ "--reveal-i": 0 } as React.CSSProperties}
            >
              {contact.titolo}
            </span>
          </h2>
        </div>
        <div className="md:col-span-5 md:pt-12">
          <p
            className="reveal-paragraph text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--color-ink-muted)" }}
          >
            {contact.corpo}
          </p>
          <div className="reveal-secondary mt-10 flex flex-col gap-4">
            <a
              href={`mailto:${contact.cta_email}?subject=Nuovo%20progetto%20—%20Agentica%20Studio`}
              className="cta-underline font-mono text-2xl tracking-[-0.01em] sm:text-3xl"
              style={{ color: "var(--color-ink)" }}
            >
              {contact.cta_email}
            </a>
            <ButtonPrimary href={`mailto:${contact.cta_email}?subject=Nuovo%20progetto%20—%20Agentica%20Studio`}>
              {contact.cta_label}
            </ButtonPrimary>
          </div>
        </div>
      </div>
    </section>
  );
}
