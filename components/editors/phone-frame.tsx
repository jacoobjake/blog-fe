"use client";

import { cn } from "@heroui/react";
import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Copies the site's styles and theme into the frame, and waits for them to load. */
async function copyStyles(frame: Document) {
  const root = document.documentElement;
  for (const { name, value } of Array.from(root.attributes)) {
    frame.documentElement.setAttribute(name, value);
  }
  frame.body.className = document.body.className;

  const sheets = document.head.querySelectorAll(
    'link[rel="stylesheet"], style',
  );
  await Promise.all(
    Array.from(sheets, (sheet) => {
      const copy = sheet.cloneNode(true) as HTMLElement;
      const loaded =
        copy.tagName === "LINK" &&
        new Promise((resolve) => {
          copy.addEventListener("load", resolve);
          copy.addEventListener("error", resolve);
        });
      frame.head.append(copy);
      return loaded;
    }),
  );
}

/**
 * Shows its children on a phone-sized screen. An iframe rather than a narrow box,
 * because the post's layout depends on the width of the screen.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const [body, setBody] = useState<HTMLElement | null>(null);
  const [isReady, setIsReady] = useState(false);

  return (
    <div className="flex min-h-0 flex-1 items-center justify-center p-5">
      <iframe
        title="Phone preview"
        srcDoc="<!doctype html>"
        className={cn(
          "h-full max-h-[844px] w-[390px] rounded-[36px] border-8 border-inverse bg-background transition-opacity",
          "box-content dark:border-surface-tertiary",
          !isReady && "opacity-0",
        )}
        onLoad={async (e) => {
          const frame = e.currentTarget.contentDocument;
          if (!frame) return;

          setBody(frame.body);
          await copyStyles(frame);
          setIsReady(true);
        }}
      />
      {body &&
        createPortal(
          <div
            // A link would open inside the frame, or take the editor away.
            onClickCapture={(e) => {
              if ((e.target as Element).closest("a")) e.preventDefault();
            }}
          >
            {children}
          </div>,
          body,
        )}
    </div>
  );
}
