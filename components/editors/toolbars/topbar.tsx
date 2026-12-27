"use client";

import { ROUND_THEME_SWITCH_CLASS } from "@/components/nav/public/header";
import { OUTLINE_BUTTON_CLASS } from "@/components/ui/outline-button-styles";
import type { AutoSaveStatus } from "@/hooks/editors";
import { useEditor } from "@craftjs/core";
import { Button, cn } from "@heroui/react";
import { FiArrowLeft, FiCheck, FiEye, FiEyeOff } from "react-icons/fi";
import { LuMonitor, LuRedo2, LuSmartphone, LuUndo2 } from "react-icons/lu";

export type PreviewDevice = "desktop" | "phone";

const PREVIEW_DEVICES = [
  { id: "desktop", label: "Desktop", Icon: LuMonitor },
  { id: "phone", label: "Phone", Icon: LuSmartphone },
] as const;

type TopbarProps = {
  title: string;
  isPreview: boolean;
  onBack: () => void;
  onPreview: () => void;
  previewDevice: PreviewDevice;
  onPreviewDeviceChange: (device: PreviewDevice) => void;
  onSave: () => void;
  onFinish: () => void;
  isSaving: boolean;
  autoSaveStatus: AutoSaveStatus;
  lastSavedAt: Date | null;
  hasUnsavedChanges: boolean;
};

function formatLastSavedAt(date: Date) {
  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Phones only have room for the short text. */
function getSaveStatus(
  autoSaveStatus: AutoSaveStatus,
  lastSavedAt: Date | null,
  hasUnsavedChanges: boolean,
) {
  if (autoSaveStatus === "saving") return { text: "Saving…" };
  if (autoSaveStatus === "error") return { text: "Save failed", isError: true };
  if (autoSaveStatus === "pending" || hasUnsavedChanges) {
    return { text: "Unsaved changes" };
  }

  return {
    text: lastSavedAt
      ? `Last saved ${formatLastSavedAt(lastSavedAt)}`
      : "All changes saved",
    shortText: "Saved",
  };
}

export const Topbar = ({
  title,
  isPreview,
  onBack,
  onPreview,
  previewDevice,
  onPreviewDeviceChange,
  onSave,
  onFinish,
  isSaving,
  autoSaveStatus,
  lastSavedAt,
  hasUnsavedChanges,
}: TopbarProps) => {
  const { actions, canUndo, canRedo } = useEditor((_, query) => ({
    canUndo: query.history.canUndo(),
    canRedo: query.history.canRedo(),
  }));
  const status = getSaveStatus(autoSaveStatus, lastSavedAt, hasUnsavedChanges);
  const editOnly = isPreview && "max-md:hidden";
  const roundButton = cn(
    ROUND_THEME_SWITCH_CLASS,
    "shrink-0 max-md:border-0 max-md:bg-transparent max-[359px]:w-9 max-[359px]:min-w-9",
  );

  return (
    <header className="flex h-15 shrink-0 items-center border-b border-border bg-surface pl-1.5 pr-3 md:h-auto md:gap-3 md:px-5 md:py-2.5">
      <Button
        variant="ghost"
        isIconOnly
        aria-label="Go back"
        className={roundButton}
        onPress={onBack}
      >
        <FiArrowLeft aria-hidden="true" />
      </Button>

      <div className="min-w-0 flex-1">
        <p className="m-0 truncate text-base font-semibold max-md:hidden">
          {title}
        </p>
        <p
          role="status"
          data-testid="auto-save-status"
          className={cn(
            "m-0 text-sm leading-tight text-muted",
            status.isError && "text-[#b3123f] dark:text-[#ff8fa6]",
          )}
        >
          {isPreview && <span className="md:hidden">Preview</span>}
          <span className={cn(isPreview && "max-md:hidden")}>
            {status.shortText ? (
              <>
                <span className="md:hidden">{status.shortText}</span>
                <span className="max-md:hidden">{status.text}</span>
              </>
            ) : (
              status.text
            )}
          </span>
        </p>
      </div>

      {isPreview && (
        <div
          role="group"
          aria-label="Preview size"
          className="flex shrink-0 rounded-full bg-default p-1 max-md:hidden"
        >
          {PREVIEW_DEVICES.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={previewDevice === id}
              className={cn(
                "flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[15px] font-medium text-muted",
                previewDevice === id && "bg-segment text-segment-foreground",
              )}
              onClick={() => onPreviewDeviceChange(id)}
            >
              <Icon aria-hidden="true" />
              <span className="max-lg:sr-only">{label}</span>
            </button>
          ))}
        </div>
      )}
      {!isPreview && (
        <>
          <Button
            variant="ghost"
            isIconOnly
            aria-label="Undo"
            className={roundButton}
            isDisabled={!canUndo}
            onPress={() => actions.history.undo()}
          >
            <LuUndo2 aria-hidden="true" />
          </Button>
          <Button
            variant="ghost"
            isIconOnly
            aria-label="Redo"
            className={roundButton}
            isDisabled={!canRedo}
            onPress={() => actions.history.redo()}
          >
            <LuRedo2 aria-hidden="true" />
          </Button>
        </>
      )}
      <Button
        variant="ghost"
        className={cn(
          OUTLINE_BUTTON_CLASS,
          "shrink-0",
          !isPreview && "max-md:hidden",
        )}
        onPress={onPreview}
      >
        {isPreview ? (
          <FiEyeOff aria-hidden="true" />
        ) : (
          <FiEye aria-hidden="true" />
        )}
        {isPreview ? "Exit preview" : "Preview"}
      </Button>
      <Button
        variant="ghost"
        className={cn(
          OUTLINE_BUTTON_CLASS,
          "shrink-0 max-md:ml-1 max-md:px-3.5 max-[359px]:px-3",
          editOnly,
        )}
        isDisabled={isSaving}
        onPress={onSave}
      >
        Save
      </Button>
      <Button
        aria-label="Finish editing"
        className={cn(
          "h-11 shrink-0 text-[15px] font-semibold max-md:ml-1.5 max-md:px-4 max-[359px]:px-3 md:h-11 md:px-5",
          editOnly,
        )}
        isDisabled={isSaving}
        onPress={onFinish}
      >
        <FiCheck aria-hidden="true" className="max-md:hidden" />
        <span>
          Finish<span className="max-md:hidden"> editing</span>
        </span>
      </Button>
    </header>
  );
};
