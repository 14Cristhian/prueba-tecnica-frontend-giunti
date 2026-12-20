"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

type RevealTag = "div" | "li" | "section";

interface RevealProps {
  children: React.ReactNode;
  as?: RevealTag;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Reveals its children with a subtle fade + rise when they scroll into view.
 * Animation plays once and is fully disabled for users who prefer reduced
 * motion. Used to give sections and cards a polished, staggered entrance.
 */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 18,
  className,
}: RevealProps) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  const variants: Variants = {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay, ease: EASE },
    },
  };

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
    >
      {children}
    </Component>
  );
}
