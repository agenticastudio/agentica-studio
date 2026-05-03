import Link from "next/link";
import type { Copy } from "@/lib/copy";
import type { Locale } from "@/lib/locale";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { LogoMark } from "@/components/ui/LogoMark";

type Props = {
  locale: Locale;
  copy: Copy;
};

export function Header({ locale, copy }: Props) {
  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in oklab, var(--color-bg) 82%, transparent)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="mx-auto flex max-w-[var(--container-page)] items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2.5 font-mono text-sm font-medium uppercase tracking-[0.04em]"
          aria-label={locale === "it" ? "Agentica Studio, vai alla homepage" : "Agentica Studio, go to homepage"}
          style={{ color: "var(--color-ink)" }}
        >
          <LogoMark size={26} />
          <span aria-hidden className="hidden sm:inline">Agentica</span>
          <span aria-hidden className="hidden sm:inline" style={{ color: "var(--color-ink-subtle)" }}>/</span>
          <span aria-hidden className="hidden sm:inline" style={{ color: "var(--color-ink-muted)" }}>Studio</span>
        </Link>

        <nav className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.1em] sm:flex">
          {copy.nav.map((item) => (
            <a
              key={item.link}
              href={item.link}
              className="cta-underline"
              style={{ color: "var(--color-ink-muted)" }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle locale={locale} copy={copy} />
          <ThemeToggle copy={copy} />
        </div>
      </div>
    </header>
  );
}
