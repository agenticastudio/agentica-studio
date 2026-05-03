import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  external?: boolean;
  variant?: "primary" | "ghost";
};

export function ButtonPrimary({ href, children, external = false, variant = "primary" }: Props) {
  const isPrimary = variant === "primary";
  const target = external ? { target: "_blank", rel: "noreferrer" } : {};

  return (
    <a
      href={href}
      {...target}
      className="group inline-flex items-center gap-3 border px-5 py-3 font-mono text-[12px] uppercase tracking-[0.1em] transition-[border-color,color] duration-200"
      style={{
        borderColor: isPrimary ? "var(--color-ink)" : "var(--color-border)",
        color: isPrimary ? "var(--color-ink)" : "var(--color-ink-muted)",
        backgroundColor: "transparent",
      }}
    >
      <span className="cta-underline">{children}</span>
      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
