import { Timestamp } from "./Timestamp";
import type { Copy } from "@/lib/copy";

type Props = { copy: Copy };

export function StatusBar({ copy }: Props) {
  const { live_label, location, version } = copy.homepage.status_bar;

  return (
    <div
      className="border-b backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in oklab, var(--color-bg) 82%, transparent)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="mx-auto flex max-w-[var(--container-page)] items-center justify-between gap-4 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="flex items-center gap-2">
            <span className="system-dot" aria-hidden />
            <span style={{ color: "var(--color-accent)" }}>{live_label}</span>
          </span>
          <span className="hidden sm:inline" style={{ color: "var(--color-ink-muted)" }}>
            ·
          </span>
          <span className="hidden text-[10px] sm:inline" style={{ color: "var(--color-ink-muted)" }}>
            {location}
          </span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <span className="hidden text-[10px] md:inline" style={{ color: "var(--color-ink-muted)" }}>
            {version}
          </span>
          <span className="hidden md:inline" style={{ color: "var(--color-ink-muted)" }}>
            ·
          </span>
          <span className="text-[10px]" style={{ color: "var(--color-ink-muted)" }}>
            <Timestamp />
          </span>
        </div>
      </div>
    </div>
  );
}
