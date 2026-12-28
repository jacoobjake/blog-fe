"use client";

import { useBlockActions } from "@/hooks/editors";
import { ROOT_NODE, useEditor, type Node } from "@craftjs/core";
import { cn } from "@heroui/react";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { describeBlock } from "./blocks";
import { DeleteBlockButton } from "./delete-block-button";

const ROW_ACTION_CLASS =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full md:size-9";

type OutlineRow = {
  id: string;
  depth: number;
  preview: string;
  isHidden: boolean;
  isRemovable: boolean;
};

function getPreview(node: Node) {
  const { text, label, alt } = node.data.props;
  const value = [text, label, alt].find((v) => typeof v === "string" && v);

  return ((value as string | undefined) ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim()
    .slice(0, 80);
}

function listBlocks(nodes: Record<string, Node>) {
  const rows: OutlineRow[] = [];

  const visit = (id: string, depth: number, isRemovable: boolean) => {
    const node = nodes[id];
    if (!node) return;

    if (id !== ROOT_NODE) {
      rows.push({
        id,
        depth,
        isRemovable,
        preview: getPreview(node),
        isHidden: node.data.hidden,
      });
    }

    const childDepth = id === ROOT_NODE ? 0 : depth + 1;
    Object.values(node.data.linkedNodes).forEach((childId) =>
      visit(childId, childDepth, false),
    );
    node.data.nodes.forEach((childId) => visit(childId, childDepth, true));
  };

  visit(ROOT_NODE, 0, false);
  return rows;
}

/** Every block in the post, in order. Choosing one selects it. */
export function Outline({ onSelect }: { onSelect?: (id: string) => void }) {
  const { selected, select } = useBlockActions();
  const { actions, query, rows } = useEditor((state) => ({
    rows: listBlocks(state.nodes),
  }));

  return (
    <ul className="m-0 flex list-none flex-col p-0">
      {rows.map((row) => {
        const node = query.node(row.id).get();
        const { parent } = node.data;
        const { label, Icon } = describeBlock(
          node,
          parent ? query.node(parent).get() : undefined,
        );
        const isSelected = selected?.id === row.id;

        return (
          <li
            key={row.id}
            className={cn(
              "flex items-center rounded-xl hover:bg-surface-secondary/60",
              isSelected && "bg-surface-secondary",
            )}
            style={{ marginLeft: Math.min(row.depth, 4) * 20 }}
          >
            <button
              type="button"
              aria-current={isSelected || undefined}
              className={cn(
                "flex min-h-12 min-w-0 flex-1 cursor-pointer items-center gap-2.5 px-3 text-left text-base md:min-h-11 md:text-[15px]",
                row.isHidden && "opacity-50",
              )}
              onClick={() => {
                select(row.id);
                onSelect?.(row.id);
              }}
            >
              <Icon aria-hidden="true" className="size-4.5 shrink-0" />
              <span className={cn("truncate", isSelected && "font-semibold")}>
                {label}
              </span>
              <span className="min-w-0 flex-1 basis-0 truncate text-muted">{row.preview}</span>
            </button>
            {row.isRemovable && (
              <>
                <button
                  type="button"
                  aria-label={
                    row.isHidden
                      ? `Show ${label.toLowerCase()} block`
                      : `Hide ${label.toLowerCase()} block`
                  }
                  className={cn(
                    ROW_ACTION_CLASS,
                    "text-muted hover:text-foreground",
                  )}
                  onClick={() => actions.setHidden(row.id, !row.isHidden)}
                >
                  {row.isHidden ? (
                    <LuEyeOff aria-hidden="true" />
                  ) : (
                    <LuEye aria-hidden="true" />
                  )}
                </button>
                <DeleteBlockButton
                  id={row.id}
                  label={label}
                  aria-label={`Delete ${label.toLowerCase()} block`}
                  className={cn(
                    ROW_ACTION_CLASS,
                    "text-[#b3123f] hover:bg-surface-secondary dark:text-[#ff8fa6]",
                  )}
                />
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
