import Link from "next/link";
import type { Copy } from "@/lib/copy";
import { otherLocale, type Locale } from "@/lib/locale";

type Props = {
  locale: Locale;
  copy: Copy;
};

export function LangToggle({ locale, copy }: Props) {
  const target = otherLocale(locale);
  const ariaLabel =
    locale === "it"
      ? "Cambia lingua, attualmente italiano"
      : "Change language, currently English";
  return (
    <Link
      href={`/${target}`}
      hrefLang={target}
      className="inline-flex h-8 items-center border px-2 font-mono text-[11px] uppercase tracking-[0.1em]"
      style={{ borderColor: "var(--color-border)" }}
      aria-label={ariaLabel}
    >
      <span aria-hidden style={{ color: "var(--color-ink)" }}>{locale.toUpperCase()}</span>
      <span aria-hidden className="mx-1.5" style={{ color: "var(--color-ink-subtle)" }}>/</span>
      <span aria-hidden style={{ color: "var(--color-ink-muted)" }}>{copy.lang_label_other}</span>
    </Link>
  );
}
