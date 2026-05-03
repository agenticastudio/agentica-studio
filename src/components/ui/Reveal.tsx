"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "header" | "p" | "article";
};

const tagMap = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  header: motion.header,
  p: motion.p,
  article: motion.article,
} as const;

export function Reveal({ children, delay = 0, className, as = "div" }: Props) {
  const Component = tagMap[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </Component>
  );
}
