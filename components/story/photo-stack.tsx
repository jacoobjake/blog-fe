"use client";

import { PhotoSlot } from "@/components/ui/contents";
import type { StoryPhoto } from "@/constants/story";
import { cn } from "@heroui/styles";
import { useState } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";

// Resting offset of each card by its depth in the stack (0 = top).
const DEPTH_POSE = [
  { x: 0, y: 0, r: -3 },
  { x: 22, y: 8, r: 6 },
  { x: -20, y: 14, r: -8 },
  { x: 30, y: 22, r: 11 },
];

const NAV_BUTTON_CLASS =
  "flex size-11 items-center justify-center rounded-full border border-border-secondary bg-surface text-foreground transition-colors hover:bg-surface-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/**
 * A stack of polaroids. Clicking the top card, or the arrows, brings the next
 * photo to the front; the counter announces the position.
 */
export default function PhotoStack({ photos }: { photos: StoryPhoto[] }) {
  const [top, setTop] = useState(0);
  const count = photos.length;

  if (count === 0) return null;

  const next = () => setTop((current) => (current + 1) % count);
  const prev = () => setTop((current) => (current - 1 + count) % count);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative h-[380px] w-[320px] max-w-[calc(100%-6rem)] min-[360px]:max-w-[calc(100%-4rem)] min-[390px]:max-w-[calc(100%-2rem)] sm:max-w-full">
        {photos.map((photo, index) => {
          const depth = (index - top + count) % count;
          const pose = DEPTH_POSE[Math.min(depth, DEPTH_POSE.length - 1)];
          const isTop = depth === 0;

          return (
            <button
              key={photo.placeholderLabel}
              type="button"
              onClick={next}
              tabIndex={isTop ? 0 : -1}
              aria-hidden={!isTop}
              aria-label={
                isTop
                  ? `${photo.caption}, photo ${index + 1} of ${count}. Show next photo`
                  : undefined
              }
              className={cn(
                "absolute inset-y-0 left-0 w-[calc(100%-20px)] cursor-pointer rounded-[10px] bg-white px-3.5 pb-4.5 pt-3.5 text-left",
                "shadow-[0_18px_40px_-18px_rgba(42,29,16,.45)]",
                "motion-safe:transition-[transform,opacity] motion-safe:duration-[450ms] motion-safe:ease-[cubic-bezier(.2,.8,.2,1)]",
                "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent",
                depth > 2 && "opacity-85",
              )}
              style={{
                transform: `translate(${pose.x}px, ${pose.y}px) rotate(${pose.r}deg)`,
                zIndex: count - depth,
              }}
            >
              <PhotoSlot
                photo={photo}
                sizes="290px"
                className="h-[270px] rounded-md bg-potato"
                placeholderClassName="text-sm font-bold tracking-[.08em] text-highlight-foreground/70"
              />
              <span className="block pt-3.5 text-center font-serif text-xl italic text-highlight-foreground">
                {photo.caption}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3.5">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous photo"
          className={NAV_BUTTON_CLASS}
        >
          <LuArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <span
          aria-live="polite"
          className="min-w-12 text-center text-[15px] font-semibold"
        >
          {top + 1} / {count}
        </span>
        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className={NAV_BUTTON_CLASS}
        >
          <LuArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
