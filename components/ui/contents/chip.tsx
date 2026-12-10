import type { ChipTone } from "@/constants/landing";
import { cn } from "@heroui/styles";

const TONE_CLASSES: Record<ChipTone, string> = {
  default: "border border-border bg-surface font-medium text-foreground",
  // Potato and olenji stay light in both themes, so they keep dark ink.
  potato: "bg-potato font-semibold text-highlight-foreground",
  olenji: "bg-olenji font-semibold text-highlight-foreground",
  ink: "bg-foreground font-semibold text-background",
  outline: "border-2 border-foreground bg-surface font-semibold text-foreground",
};

export default function Chip({
  tone = "default",
  className,
  children,
}: {
  tone?: ChipTone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3.5 py-2 text-[15px]",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
