"use client";

import { useBlockActions } from "@/hooks/editors";
import { useEditor } from "@craftjs/core";
import { BLOCKS, createBlockTree } from "../blocks";

/** The blocks to add: drag one into the post, or press it to add it after the selected block. */
export default function LeftBar() {
  const { connectors, query } = useEditor();
  const { add } = useBlockActions();

  return (
    <aside
      aria-label="Add a block"
      className="hidden shrink-0 flex-col gap-2.5 overflow-y-auto border-r border-border bg-surface px-3.5 py-5 md:flex"
    >
      {BLOCKS.map((block) => (
        <button
          key={block.type}
          type="button"
          aria-label={`Add ${block.label.toLowerCase()}`}
          ref={(element) => {
            if (element) {
              connectors.create(element, () => createBlockTree(query, block));
            }
          }}
          onClick={() => add(block)}
          className="flex h-16.5 w-19 shrink-0 cursor-grab flex-col items-center justify-center gap-1.5 rounded-[14px] border border-border bg-background text-[13px] font-semibold hover:bg-surface-secondary"
        >
          <block.Icon aria-hidden="true" className="size-5" />
          {block.label === "Two columns" ? "Columns" : block.label}
        </button>
      ))}
    </aside>
  );
}
