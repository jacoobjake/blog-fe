"use client";

import { useEffect, type RefObject } from "react";

/**
 * Keeps an element the size of the visible part of the screen, so its bottom
 * bar stays above the on-screen keyboard.
 */
export function useVisibleViewport(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const viewport = window.visualViewport;
    const element = ref.current;
    if (!viewport || !element) return;

    const update = () => {
      // While zoomed in, the visible part is smaller for another reason.
      if (viewport.scale > 1.01) return;
      element.style.height = `${viewport.height}px`;
      element.style.top = `${viewport.offsetTop}px`;
    };

    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
    };
  }, [ref]);
}
