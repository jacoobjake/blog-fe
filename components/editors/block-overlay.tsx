"use client";

import { useBlockActions } from "@/hooks/editors";
import { useEditor } from "@craftjs/core";
import { cn } from "@heroui/react";
import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import {
  LuArrowDown,
  LuArrowUp,
  LuMove,
  LuSquareDashed,
  LuTrash2,
} from "react-icons/lu";

const TOOL_CLASS =
  "flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-accent-foreground/15 disabled:cursor-default disabled:opacity-40";

/** Marks a block's element; the outlines themselves are in globals.css. */
function useBlockMark(dom: HTMLElement | null, mark: "selected" | "hovered") {
  useEffect(() => {
    if (!dom) return;
    dom.setAttribute("data-block", mark);
    return () => {
      dom.removeAttribute("data-block");
    };
  }, [dom, mark]);
}

/**
 * The selected block's outline and toolbar (its name only on phones, where the
 * actions are in the bottom bar). `canvasRef` must be positioned and hold the post.
 */
export function BlockOverlay({
  canvasRef,
}: {
  canvasRef: RefObject<HTMLDivElement | null>;
}) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const { selected, moveUp, moveDown, selectParent, remove } =
    useBlockActions();
  const { connectors, selectedDom, hoveredDom, blockOrder } = useEditor(
    (state) => {
      const [selectedId] = state.events.selected;
      const [hoveredId] = state.events.hovered;

      return {
        selectedDom: state.nodes[selectedId]?.dom ?? null,
        hoveredDom:
          hoveredId !== selectedId ? (state.nodes[hoveredId]?.dom ?? null) : null,
        // Moving blocks shifts the selected one without resizing anything.
        blockOrder: Object.values(state.nodes)
          .map((node) => node.data.nodes.join())
          .join("|"),
      };
    },
  );

  useBlockMark(hoveredDom, "hovered");
  useBlockMark(selectedDom, "selected");

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const canvas = canvasRef.current;
    if (!overlay || !canvas || !selectedDom) return;

    const place = () => {
      const block = selectedDom.getBoundingClientRect();
      const origin = canvas.getBoundingClientRect();
      overlay.style.left = `${block.left - origin.left}px`;
      overlay.style.top = `${block.top - origin.top}px`;
      overlay.style.width = `${block.width}px`;
      overlay.style.height = `${block.height}px`;

      // On the block's right edge, but never past the edges of the post.
      const toolbar = toolbarRef.current;
      if (toolbar) {
        const furthestRight = origin.width - toolbar.offsetWidth - 4;
        const wanted = block.right - origin.left - toolbar.offsetWidth - 8;
        const left = Math.max(4, Math.min(furthestRight, wanted));
        toolbar.style.left = `${left - (block.left - origin.left)}px`;
      }
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(selectedDom);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [blockOrder, canvasRef, selectedDom, selected?.label]);

  if (!selected || !selectedDom) return null;

  return (
    <div
      ref={overlayRef}
      className="pointer-events-none absolute z-20"
      data-testid="block-overlay"
    >
      <span className="absolute -top-3.5 left-2 rounded-full bg-accent px-2.5 py-0.5 text-[13px] font-semibold text-accent-foreground md:hidden">
        {selected.label}
      </span>

      {/* Taller than the block by the toolbar, which stays in view on long blocks. */}
      <div
        ref={toolbarRef}
        className="absolute -top-9.5 -bottom-1 w-max max-md:hidden"
      >
        <div
          key={selected.id}
          role="toolbar"
          aria-label="Block actions"
          className={cn(
            "pointer-events-auto sticky top-2 flex min-h-10 items-center rounded-full bg-accent py-0.5 pl-3.5 pr-1 text-sm font-semibold text-accent-foreground",
            !selected.isDeletable && !selected.parentId && "pr-3.5",
          )}
        >
          <span className="whitespace-nowrap">{selected.label}</span>
          {selected.isMovable && (
            <>
              <button
                type="button"
                aria-label="Drag to move"
                title="Drag to move"
                className={cn(TOOL_CLASS, "ml-2 cursor-move")}
                ref={(element) => {
                  if (element) connectors.drag(element, selected.id);
                }}
              >
                <LuMove aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Move up"
                title="Move up"
                className={TOOL_CLASS}
                disabled={!selected.canMoveUp}
                onClick={moveUp}
              >
                <LuArrowUp aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Move down"
                title="Move down"
                className={TOOL_CLASS}
                disabled={!selected.canMoveDown}
                onClick={moveDown}
              >
                <LuArrowDown aria-hidden="true" />
              </button>
            </>
          )}
          {selected.parentId && (
            <button
              type="button"
              aria-label="Select parent block"
              title="Select parent block"
              className={TOOL_CLASS}
              onClick={selectParent}
            >
              <LuSquareDashed aria-hidden="true" />
            </button>
          )}
          {selected.isDeletable && (
            <button
              type="button"
              aria-label="Delete block"
              title="Delete block"
              className={TOOL_CLASS}
              onClick={remove}
            >
              <LuTrash2 aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
