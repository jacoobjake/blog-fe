"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "potato-buddy";
const CHANGE_EVENT = "potato-buddy-change";

/** On unless turned off; off by default for people who prefer reduced motion. */
function readEnabled(): boolean {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "on") return true;
  if (stored === "off") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  // Keeps other tabs in sync.
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function setEnabled(enabled: boolean) {
  localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/**
 * Whether the walking potato is shown, saved in localStorage. Always false on the
 * server, so the potato only appears after hydration.
 */
export function usePotatoBuddy() {
  const enabled = useSyncExternalStore(subscribe, readEnabled, () => false);
  return { enabled, setEnabled };
}
