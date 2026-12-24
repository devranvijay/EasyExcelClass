"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

// Critically damped spring (no overshoot) — Apple's default for non-momentum UI
export const SPRING = { type: "spring", bounce: 0, duration: 0.7 } as const;

/** Fades + lifts content in once as it scrolls into view. Honors prefers-reduced-motion (opacity only). */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ ...SPRING, delay }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
