import { cn } from "@heroui/react";

type UserInitialProps = {
  name?: string;
  className?: string;
};

export default function UserInitial({ name, className }: UserInitialProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-potato font-bold text-[#2b1f14]",
        className,
      )}
    >
      {name?.charAt(0).toUpperCase()}
    </span>
  );
}
