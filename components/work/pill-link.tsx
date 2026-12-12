import type { WorkLink } from "@/constants/work";
import { cn } from "@heroui/styles";
import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const LOGOS: Record<NonNullable<WorkLink["logo"]>, IconType> = {
  linkedin: FaLinkedin,
  github: FaGithub,
};

/** Link text with the brand logo in front, when the link has one. */
export function LinkLabel({ link }: { link: WorkLink }) {
  const Logo = link.logo ? LOGOS[link.logo] : undefined;
  return (
    <>
      {Logo && <Logo aria-hidden="true" className="size-5 shrink-0" />}
      {link.label}
    </>
  );
}

export const PILL_CLASS = cn(
  "inline-flex min-h-11 items-center gap-2 rounded-full px-5.5 py-3.5 text-base font-semibold no-underline",
  "border motion-safe:transition-[background-color,border-color,color,box-shadow] motion-safe:duration-200",
  // Colours invert on hover (per variant) and the button glows in the accent colour.
  "hover:shadow-[0_0_22px_-2px_var(--accent)]",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
);

/** Pill variants on the page background. */
export const PILL_VARIANT = {
  solid: "border-foreground bg-foreground text-background hover:bg-background hover:text-foreground",
  outline:
    "border-border-secondary bg-surface text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
};
