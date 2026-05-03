type Props = {
  className?: string;
  opacity?: number;
};

const RADIAL_LINES = [0, 8, 16, 24, 32, 40, 60, 68, 76, 84, 92, 100];
const HORIZON_LINES = [
  { y: 18, opacity: 0.5 },
  { y: 38, opacity: 0.7 },
  { y: 58, opacity: 0.85 },
  { y: 75, opacity: 1 },
  { y: 88, opacity: 1 },
  { y: 96, opacity: 1 },
];

export function PerspectiveGrid({ className, opacity = 0.04 }: Props) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
    >
      <g
        stroke="var(--color-accent)"
        strokeWidth="0.08"
        fill="none"
        style={{ opacity }}
      >
        {RADIAL_LINES.map((x) => (
          <line key={`r-${x}`} x1={x} y1="0" x2="50" y2="100" vectorEffect="non-scaling-stroke" />
        ))}
        {HORIZON_LINES.map((line) => (
          <line
            key={`h-${line.y}`}
            x1="0"
            y1={line.y}
            x2="100"
            y2={line.y}
            opacity={line.opacity}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}
