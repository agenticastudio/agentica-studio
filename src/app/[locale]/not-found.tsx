import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-[var(--container-page)] flex-col items-start justify-center gap-8 px-4 py-24 sm:px-6 lg:px-8">
      <p
        className="font-mono text-[11px] uppercase tracking-[0.14em]"
        style={{ color: "var(--color-accent)" }}
      >
        404 / NOT FOUND
      </p>
      <h1
        className="font-mono text-8xl font-medium tracking-[-0.04em] sm:text-[10rem]"
        style={{ color: "var(--color-ink)" }}
      >
        404
      </h1>
      <p className="max-w-md text-base leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
        Questa pagina non c&apos;è. Forse non c&apos;è mai stata.
        <br />
        This page doesn&apos;t exist. Maybe it never did.
      </p>
      <div className="flex gap-6">
        <Link href="/it" className="cta-underline font-mono text-sm uppercase tracking-[0.1em]">
          Home IT →
        </Link>
        <Link href="/en" className="cta-underline font-mono text-sm uppercase tracking-[0.1em]">
          Home EN →
        </Link>
      </div>
    </div>
  );
}
