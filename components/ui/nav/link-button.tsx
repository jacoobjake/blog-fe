import { buttonVariants, cn } from "@heroui/styles";
import Link from "next/link";
import type { ComponentProps } from "react";

type LinkButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "outline";
};

export default function LinkButton({
  variant = "primary",
  className,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant: variant === "primary" ? "primary" : "ghost" }),
        "h-11 px-5 text-[15px] font-semibold md:h-11",
        variant === "outline" &&
          "border border-border-secondary bg-surface text-foreground hover:bg-surface-secondary",
        className,
      )}
      {...props}
    />
  );
}
