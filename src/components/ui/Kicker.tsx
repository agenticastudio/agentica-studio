type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Kicker({ children, className }: Props) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] ${className ?? ""}`}
      style={{ color: "var(--color-ink-muted)" }}
    >
      <span
        aria-hidden
        className="marker-line h-[1px] w-8"
        style={{ backgroundColor: "var(--color-accent)" }}
      />
      <span className="marker-text">{children}</span>
    </p>
  );
}
