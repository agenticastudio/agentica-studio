type Props = {
  fade?: boolean;
  className?: string;
};

export function GridBackground({ fade = true, className }: Props) {
  return (
    <>
      <div
        aria-hidden
        className={`grid-uniform pointer-events-none absolute inset-0 ${className ?? ""}`}
      />
      {fade && (
        <div
          aria-hidden
          className="grid-fade pointer-events-none absolute right-0 bottom-0 left-0 h-20"
        />
      )}
    </>
  );
}
