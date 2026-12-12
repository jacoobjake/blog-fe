"use client";

import { cn } from "@heroui/styles";
import { useEffect, useRef, useState } from "react";
import { LuArrowUp } from "react-icons/lu";

/** Round button, styled like the header's theme switch, shown after a screen of scrolling. */
export default function ScrollTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const nextVisible = window.scrollY > window.innerHeight;

      if (nextVisible !== isVisibleRef.current) {
        isVisibleRef.current = nextVisible;
        setIsVisible(nextVisible);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollToTop}
      // Out of the tab order and hidden from screen readers while invisible.
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      className={cn(
        "fixed bottom-6 right-6 z-50 flex size-12 cursor-pointer items-center justify-center rounded-full border border-border-secondary bg-surface text-foreground sm:bottom-10 sm:right-10",
        "shadow-[0_12px_28px_-14px_rgba(22,26,19,.45)] hover:bg-surface-secondary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        "motion-safe:transition-[opacity,transform,background-color] motion-safe:duration-300",
        isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <LuArrowUp aria-hidden="true" className="size-5" />
    </button>
  );
}
