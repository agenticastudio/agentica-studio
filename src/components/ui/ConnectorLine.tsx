"use client";

import { motion } from "motion/react";

export function ConnectorLine() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 md:block"
      style={{
        backgroundColor: "color-mix(in oklab, var(--color-accent) 22%, transparent)",
        transformOrigin: "top center",
      }}
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
