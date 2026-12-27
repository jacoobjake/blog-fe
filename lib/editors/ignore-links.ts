import type { MouseEvent } from "react";

/** Keeps a press on one of the post's links from leaving the editor. */
export function ignoreLinks(e: MouseEvent) {
  if ((e.target as Element).closest("a")) e.preventDefault();
}
