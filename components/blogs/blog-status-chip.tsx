import { cn } from "@heroui/styles";

export default function BlogStatusChip({
  isPublished,
}: {
  isPublished: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-3 py-1 text-[13px] font-semibold",
        isPublished
          ? "bg-[#e4ecd0] text-[#3f7a1e] dark:bg-[#2c3a1e] dark:text-[#a5d67a]"
          : "bg-surface-secondary text-muted",
      )}
    >
      {isPublished ? "Published" : "Draft"}
    </span>
  );
}
