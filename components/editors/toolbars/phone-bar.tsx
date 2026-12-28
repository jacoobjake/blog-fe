"use client";

import BottomSheet from "@/components/ui/bottom-sheet";
import { useBlockActions } from "@/hooks/editors";
import { cn } from "@heroui/react";
import { useState } from "react";
import {
  LuArrowDown,
  LuArrowUp,
  LuEye,
  LuFileText,
  LuLayers,
  LuPlus,
  LuSlidersHorizontal,
  LuSquareDashed,
} from "react-icons/lu";
import { BLOCKS } from "../blocks";
import { DeleteBlockButton } from "../delete-block-button";
import { BlockSettings } from "../block-settings";
import { Outline } from "../outline";

type Sheet = "add" | "outline" | "settings" | "details";

const ICON_BUTTON_CLASS =
  "flex size-11 items-center justify-center rounded-xl active:bg-surface-secondary disabled:opacity-35 [&>svg]:size-5";

/** The phone editor's bottom bar and the sheets it opens. */
export default function PhoneBar({ onPreview }: { onPreview: () => void }) {
  const {
    selected,
    addHint,
    add,
    moveUp,
    moveDown,
    selectParent,
    deselect,
  } = useBlockActions();
  const [sheet, setSheet] = useState<Sheet | null>(null);

  // The post header is edited in its sheet: choosing it opens the sheet, closing it lets go.
  const openSheet = selected?.isHeader ? "details" : sheet;
  const block = selected?.isHeader ? null : selected;

  const sheetProps = (name: Sheet) => ({
    isOpen: openSheet === name,
    onOpenChange: (isOpen: boolean) => {
      if (isOpen) return;
      setSheet(null);
      if (selected?.isHeader) deselect();
    },
  });

  return (
    <>
      <div
        data-bottom-bar
        className="shrink-0 border-t border-border bg-surface px-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-2 md:hidden"
        // Keeps the text focused, so moving a block doesn't close the keyboard.
        onMouseDown={(e) => e.preventDefault()}
      >
        {block ? (
          <div
            role="toolbar"
            aria-label="Block actions"
            className="flex items-center justify-between"
          >
            <button
              type="button"
              aria-label="Add block below"
              className={cn(
                ICON_BUTTON_CLASS,
                "rounded-full bg-accent text-accent-foreground active:bg-accent",
              )}
              onClick={() => setSheet("add")}
            >
              <LuPlus aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Move up"
              className={ICON_BUTTON_CLASS}
              disabled={!block.canMoveUp}
              onClick={moveUp}
            >
              <LuArrowUp aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Move down"
              className={ICON_BUTTON_CLASS}
              disabled={!block.canMoveDown}
              onClick={moveDown}
            >
              <LuArrowDown aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Select parent block"
              className={ICON_BUTTON_CLASS}
              disabled={!block.parentId}
              onClick={selectParent}
            >
              <LuSquareDashed aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Block settings"
              className={ICON_BUTTON_CLASS}
              onClick={() => setSheet("settings")}
            >
              <LuSlidersHorizontal aria-hidden="true" />
            </button>
            <DeleteBlockButton
              // A new block starts with its own closed dialog.
              key={block.id}
              id={block.id}
              label={block.label}
              isDisabled={!block.isDeletable}
              className={cn(
                ICON_BUTTON_CLASS,
                "text-[#b3123f] dark:text-[#ff8fa6]",
              )}
            />
            <button
              type="button"
              className="min-h-11 px-2.5 text-base font-semibold text-accent-strong"
              onClick={deselect}
            >
              Done
            </button>
          </div>
        ) : (
          <div
            role="toolbar"
            aria-label="Editor"
            className="grid grid-cols-4 gap-1"
          >
            {[
              { label: "Add block", Icon: LuPlus, onClick: () => setSheet("add") },
              { label: "Outline", Icon: LuLayers, onClick: () => setSheet("outline") },
              { label: "Post details", Icon: LuFileText, onClick: () => setSheet("details") },
              { label: "Preview", Icon: LuEye, onClick: onPreview },
            ].map(({ label, Icon, onClick }) => (
              <button
                key={label}
                type="button"
                className="flex min-h-12 flex-col items-center justify-center gap-1 rounded-xl text-sm font-semibold active:bg-surface-secondary"
                onClick={onClick}
              >
                <Icon aria-hidden="true" className="size-5" />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <BottomSheet title="Add a block" {...sheetProps("add")}>
        <p className="m-0 text-[15px] text-muted">{addHint}</p>
        <div className="grid grid-cols-3 gap-2.5">
          {BLOCKS.map((item) => (
            <button
              key={item.type}
              type="button"
              className="flex h-23 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface text-sm font-semibold active:bg-surface-secondary"
              onClick={() => {
                add(item);
                setSheet(null);
              }}
            >
              <item.Icon aria-hidden="true" className="size-6" />
              {item.label}
            </button>
          ))}
        </div>
      </BottomSheet>

      <BottomSheet
        title={block?.label ?? "Block settings"}
        {...sheetProps("settings")}
      >
        <BlockSettings />
      </BottomSheet>

      <BottomSheet title="Outline" {...sheetProps("outline")}>
        <Outline onSelect={() => setSheet(null)} />
      </BottomSheet>

      <BottomSheet
        title="Post details"
        className="h-[90dvh]"
        {...sheetProps("details")}
      >
        <BlockSettings isPostDetails />
      </BottomSheet>
    </>
  );
}
