"use client";

import { AnimatePresence, MotionConfig, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { YOUTUBE_SUBSCRIBE } from "@/lib/site";
import { SPRING } from "./Motion";

const SHOW_AFTER_PX = 700;

/** Floating subscribe prompt that appears after the visitor has scrolled; dismissible. */
export default function SubscribePill() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > SHOW_AFTER_PX));

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {scrolled && !dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={SPRING}
            className="fixed inset-x-0 bottom-5 z-50 mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full border border-white/40 bg-white/70 p-1.5 pl-5 shadow-xl backdrop-blur-xl [backdrop-filter:blur(20px)_saturate(180%)]"
          >
            <span className="text-sm font-medium">New Excel lessons every week</span>
            <a
              href={YOUTUBE_SUBSCRIBE}
              target="_blank"
              rel="noopener"
              className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-white transition-transform duration-100 hover:bg-brand-dark active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Subscribe
            </a>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss"
              className="grid size-8 place-items-center rounded-full text-muted hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-brand"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
