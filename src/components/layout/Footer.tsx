import Link from "next/link";
import type { Copy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";

type Props = {
  locale: Locale;
  copy: Copy;
};

export function Footer({ locale, copy }: Props) {
  return (
    <footer
      className="border-t pt-16 pb-12 font-mono text-[11px] uppercase tracking-[0.08em]"
      style={{ borderColor: "var(--color-border)", color: "var(--color-ink-muted)" }}
    >
      <div className="mx-auto grid max-w-[var(--container-page)] gap-10 px-4 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <p className="text-sm normal-case tracking-normal" style={{ color: "var(--color-ink)" }}>
            <span style={{ color: "var(--color-ink-muted)" }}>{copy.footer.tagline}</span>
          </p>
          <p className="mt-3 text-[10px]" style={{ color: "var(--color-ink-subtle)" }}>
            {copy.footer.copyright}
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-[10px]" style={{ color: "var(--color-ink-subtle)" }}>
            {copy.footer.links_label}
          </p>
          <ul className="mt-3 space-y-2">
            {copy.nav.map((item) => (
              <li key={item.link}>
                <a href={item.link} className="cta-underline" style={{ color: "var(--color-ink)" }}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-[10px]" style={{ color: "var(--color-ink-subtle)" }}>
            {locale === "it" ? "Contatto" : "Contact"}
          </p>
          <a
            href={`mailto:${copy.homepage.contact.cta_email}`}
            className="cta-underline mt-3 block text-sm normal-case tracking-normal"
            style={{ color: "var(--color-ink)" }}
          >
            {copy.homepage.contact.cta_email}
          </a>
          <p className="mt-6 flex items-center gap-2 text-[10px]" style={{ color: "var(--color-ink-subtle)" }}>
            <span className="system-dot" aria-hidden />
            <span>{copy.footer.system_info}</span>
          </p>
        </div>
      </div>

      <div
        className="mx-auto mt-16 flex max-w-[var(--container-page)] flex-wrap items-center justify-between gap-3 border-t px-4 pt-6 text-[10px] sm:px-6 lg:px-8"
        style={{ borderColor: "var(--color-border)", color: "var(--color-ink-subtle)" }}
      >
        <span>FIRENZE 43.7696° N · 11.2558° E</span>
        <Link
          href={`/${locale === "it" ? "en" : "it"}`}
          hrefLang={locale === "it" ? "en" : "it"}
          className="cta-underline"
        >
          {locale === "it" ? "English version →" : "Versione italiana →"}
        </Link>
      </div>
    </footer>
  );
}
