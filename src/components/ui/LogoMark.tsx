type Props = {
  size?: number;
  className?: string;
  monochrome?: boolean;
};

export function LogoMark({ size = 28, className, monochrome = false }: Props) {
  const innerFill = monochrome ? "currentColor" : "#2A4DDB";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M 48 6 L 7 92 L 30 92 L 48 50 L 50 50 L 50 30 Z"
        fill="currentColor"
      />
      <path
        d="M 52 6 L 93 92 L 70 92 L 52 50 L 50 50 L 50 30 Z"
        fill="currentColor"
      />
      <path
        d="M 50 56 L 30 92 L 70 92 Z"
        fill={innerFill}
      />
    </svg>
  );
}
