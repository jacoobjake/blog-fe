"use client";

import { motion, useScroll } from "motion/react";

/** Thin bar along the top of the window that fills as the page is read. */
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 bg-surface-secondary">
      <motion.div
        className="h-full origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
