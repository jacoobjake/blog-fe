"use client";

import { cn, Modal } from "@heroui/react";
import type { ReactNode } from "react";

type BottomSheetProps = {
  title: string;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  className?: string;
  children: ReactNode;
};

/** A dialog that slides up from the bottom edge. For phones only. */
export default function BottomSheet({
  title,
  isOpen,
  onOpenChange,
  className,
  children,
}: BottomSheetProps) {
  return (
    <Modal.Backdrop
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      className={cn(
        "bg-foreground/30",
        "data-entering:animate-in data-entering:fade-in-0 data-entering:duration-300",
        "data-exiting:animate-out data-exiting:fade-out-0 data-exiting:duration-300",
      )}
    >
      <Modal.Container
        className={cn(
          "data-entering:animate-in data-entering:slide-in-from-bottom-full data-entering:duration-400 data-entering:ease-out-quint",
          "data-exiting:animate-out data-exiting:slide-out-to-bottom-full data-exiting:duration-300 data-exiting:ease-out-quint",
        )}
      >
        <Modal.Dialog
          className={cn(
            "fixed inset-x-0 bottom-0 m-0 flex max-h-[90dvh] w-full max-w-none flex-col gap-4 overflow-y-auto rounded-none rounded-t-3xl bg-background px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3",
            className,
          )}
        >
          <div className="flex items-center justify-between">
            <Modal.Heading className="font-serif text-2xl font-semibold">
              {title}
            </Modal.Heading>
            <Modal.CloseTrigger className="static size-11 rounded-full bg-transparent text-foreground hover:bg-surface-secondary" />
          </div>
          {children}
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
