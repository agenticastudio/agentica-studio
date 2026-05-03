"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CursorRing() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 24, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 24, mass: 0.6 });

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    if (reduce || !fine || !desktop || window.innerWidth < 768) return;

    setEnabled(true);
    document.documentElement.classList.add("cursor-custom");

    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return setHovering(false);
      const interactive = target.closest("a, button, [role='button'], [data-cursor='active']");
      setHovering(Boolean(interactive));
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.documentElement.classList.remove("cursor-custom");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        data-cursor-ring="true"
        className="pointer-events-none fixed top-0 left-0 z-[60] mix-blend-difference"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      >
        <div
          className="size-1.5 rounded-full"
          style={{ backgroundColor: "var(--color-ink)" }}
        />
      </motion.div>
      <motion.div
        aria-hidden
        data-cursor-ring="true"
        className="pointer-events-none fixed top-0 left-0 z-[59]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 1.4 : 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <div
          className="size-7 rounded-full border"
          style={{
            borderColor: hovering ? "var(--color-accent)" : "var(--color-ink-subtle)",
            transition: "border-color 200ms var(--ease-out-soft)",
          }}
        />
      </motion.div>
    </>
  );
}
