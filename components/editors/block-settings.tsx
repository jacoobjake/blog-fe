"use client";

import { useEditor } from "@craftjs/core";
import { createElement } from "react";
import { isPostHeader } from "./blocks";

/** The selected block's settings, or the post details when `isPostDetails` is set. */
export function BlockSettings({ isPostDetails = false }) {
  const { id, settings } = useEditor((state) => {
    const [selectedId] = state.events.selected;
    const node = isPostDetails
      ? Object.values(state.nodes).find(isPostHeader)
      : state.nodes[selectedId];

    return { id: node?.id, settings: node?.related.settings };
  });

  if (!settings) {
    return (
      <p className="m-0 text-[15px] text-muted">
        This block has no settings.
      </p>
    );
  }

  return createElement(settings, { key: id });
}
