"use client";

import { cn } from "@heroui/react";
import { PotatoIcon } from "./potato-svg";
import { usePotatoBuddy } from "./use-potato-buddy";

/** Turns the walking potato on or off; the choice is remembered on this device. */
export default function PotatoToggle({ className }: { className?: string }) {
  const { enabled, setEnabled } = usePotatoBuddy();

  return (
    <button
      type="button"
      aria-pressed={enabled}
      aria-label="Walking potato"
      title={enabled ? "Hide the walking potato" : "Show the walking potato"}
      onClick={() => setEnabled(!enabled)}
      className={cn(
        "relative flex cursor-pointer items-center justify-center transition-colors",
        className,
      )}
    >
      <PotatoIcon className="size-5" />
      {!enabled && (
        <span
          aria-hidden="true"
          className="absolute h-0.5 w-6 rotate-45 rounded-full bg-current"
        />
      )}
    </button>
  );
}
