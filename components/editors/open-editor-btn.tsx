"use client";

import { ROUND_THEME_SWITCH_CLASS } from "@/components/nav/public/header";
import { LinkButton } from "@/components/ui/nav";
import { blogEditorHref, getEditorOrigin } from "@/lib/editors/editor-links";
import { cn } from "@heroui/styles";
import { usePathname } from "next/navigation";
import { FiEdit2 } from "react-icons/fi";

type OpenEditorButtonProps = {
  slug: string;
  showLabel?: boolean;
  className?: string;
};

export default function OpenEditorButton({
  slug,
  showLabel = false,
  className,
}: OpenEditorButtonProps) {
  const from = getEditorOrigin(usePathname());

  return (
    <LinkButton
      href={blogEditorHref({ slug, from })}
      variant="outline"
      aria-label={showLabel ? undefined : "Open editor"}
      className={cn(
        !showLabel && [ROUND_THEME_SWITCH_CLASS, "px-0 md:w-11"],
        className,
      )}
    >
      <FiEdit2 aria-hidden="true" />
      {showLabel && "Open editor"}
    </LinkButton>
  );
}
