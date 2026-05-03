"use client";

import { Kicker } from "@/components/ui/Kicker";
import { ProfileCard } from "@/components/ui/ProfileCard";
import { HeadlineReveal } from "@/components/ui/HeadlineReveal";
import { ConnectorLine } from "@/components/ui/ConnectorLine";
import { DaysCounter } from "@/components/ui/DaysCounter";
import { GlobalParticles } from "@/components/ui/GlobalParticles";
import { GridBackground } from "@/components/ui/GridBackground";
import { useReveal } from "@/hooks/useReveal";
import type { Copy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";

type Props = {
  copy: Copy;
  aboutId: string;
  locale: Locale;
};

const STUDIO_OPENED_ISO = "2026-04-29";

const dateLabels = {
  it: { prefix: "29 apr 2026 —", unitSingular: "giorno", unitPlural: "giorni" },
  en: { prefix: "Apr 29, 2026 —", unitSingular: "day", unitPlural: "days" },
};

const profileCopy = {
  it: {
    title: "PROFILO",
    caption: "Identità del sistema · letta in tempo reale",
    rows: [
      { label: "NOME", value: "Aleksander Sincic" },
      { label: "RUOLO", value: "designer + sviluppatore", accent: true },
      { label: "BASE", value: "Firenze, IT" },
      { label: "MODALITÀ", value: "solo founder" },
    ],
    statusRow: { label: "STATUS", value: "aperto a nuovi progetti", accent: true, cursorBlink: true },
  },
  en: {
    title: "PROFILE",
    caption: "System identity · read live",
    rows: [
      { label: "NAME", value: "Aleksander Sincic" },
      { label: "ROLE", value: "designer + developer", accent: true },
      { label: "BASE", value: "Florence, IT" },
      { label: "MODE", value: "solo founder" },
    ],
    statusRow: { label: "STATUS", value: "open for new projects", accent: true, cursorBlink: true },
  },
};

export function About({ copy, aboutId, locale }: Props) {
  const { about } = copy.homepage;
  const paragraphs = about.corpo.split("\n\n");
  const titoloLines = about.titolo.split("\n");
  const profile = profileCopy[locale];
  const dateLabel = dateLabels[locale];
  const { ref, visible } = useReveal<HTMLElement>(0.25);

  const dateRow = {
    label: locale === "it" ? "DAL" : "SINCE",
    value: (
      <DaysCounter
        fromIso={STUDIO_OPENED_ISO}
        prefix={dateLabel.prefix}
        unitSingular={dateLabel.unitSingular}
        unitPlural={dateLabel.unitPlural}
        delayMs={400 + 2 * 80}
      />
    ),
  };

  const allRows = [profile.rows[0], profile.rows[1], dateRow, profile.rows[2], profile.rows[3], profile.statusRow];

  return (
    <section
      ref={ref}
      id={aboutId}
      className={`reveal-section group relative overflow-hidden border-b ${visible ? "is-visible" : ""}`}
      style={{ borderColor: "var(--color-border)" }}
    >
      <GridBackground />
      <GlobalParticles count={22} />
      <ConnectorLine />
      <div className="mx-auto grid max-w-[var(--container-page)] gap-12 px-4 sm:px-6 md:grid-cols-12 md:gap-10 lg:px-8">
        <div className="md:col-span-5">
          <Kicker>{about.kicker}</Kicker>

          <div className="mt-6">
            <HeadlineReveal lines={titoloLines} />
          </div>

          <div
            className="reveal-secondary mt-10 hidden md:block"
            style={{ perspective: "600px" }}
          >
            <ProfileCard
              title={profile.title}
              caption={profile.caption}
              rows={allRows}
            />
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7 md:flex md:flex-col md:justify-center">
          {paragraphs.map((paragraph, i) => {
            const isConclusion = i === paragraphs.length - 1 && paragraphs.length > 1;
            return (
              <p
                key={i}
                className="reveal-paragraph mb-5 text-base leading-relaxed sm:text-lg"
                style={{ color: isConclusion ? "var(--color-ink-muted)" : "var(--color-ink)" }}
              >
                {paragraph}
              </p>
            );
          })}

          <div className="mt-10 md:hidden">
            <ProfileCard
              title={profile.title}
              caption={profile.caption}
              rows={allRows}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
