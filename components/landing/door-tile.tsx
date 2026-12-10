import type { DoorTone, LandingDoor } from "@/constants/landing";
import { cn } from "@heroui/styles";
import Link from "next/link";
import { PotatoIcon } from "@/components/ui/icons";
import type { ComponentType, SVGAttributes } from "react";
import { LuBriefcase } from "react-icons/lu";

const ICONS: Record<
  LandingDoor["icon"],
  ComponentType<SVGAttributes<SVGElement>>
> = {
  briefcase: LuBriefcase,
  potato: PotatoIcon,
};

// Both tones use tokens that keep the same light/dark character in either
// theme, so each tile reads the same in light and dark mode.
const TONE: Record<
  DoorTone,
  {
    tile: string;
    icon: string;
    eyebrow: string;
    description: string;
    tag: string;
    decor: React.ReactNode;
  }
> = {
  professional: {
    tile: "bg-blueprint text-blueprint-foreground",
    icon: "text-highlight",
    eyebrow: "text-highlight",
    description: "text-blueprint-muted",
    tag: "border border-blueprint-border",
    decor: (
      <div className="absolute -right-[60px] -top-[60px] size-60 rounded-full bg-accent opacity-35" />
    ),
  },
  personal: {
    tile: "bg-warm text-warm-foreground",
    icon: "text-warm-foreground",
    eyebrow: "text-rust",
    description: "text-text-secondary",
    tag: "bg-surface text-foreground",
    decor: (
      <>
        <div className="absolute -top-[50px] right-10 size-[170px] rounded-[45%_55%_60%_40%] bg-potato" />
        <div className="absolute -right-10 top-10 size-[150px] rounded-full bg-olenji" />
      </>
    ),
  },
};

export default function DoorTile({ door }: { door: LandingDoor }) {
  const tone = TONE[door.tone];
  const Icon = ICONS[door.icon];

  return (
    <Link
      href={door.href}
      className={cn(
        "group relative flex min-h-[380px] min-w-0 flex-[1_1_420px] flex-col gap-4 overflow-hidden rounded-[32px] p-8 no-underline sm:p-10",
        "transition-[flex-grow,transform,box-shadow] duration-[450ms] ease-[cubic-bezier(.2,.8,.2,1)]",
        "hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(22,26,19,.45)]",
        "motion-safe:group-data-[grow=true]/doors:hover:grow-[1.55]",
        "focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent",
        tone.tile,
      )}
    >
      <div aria-hidden="true">{tone.decor}</div>
      <Icon
        aria-hidden="true"
        className={cn("relative size-11 stroke-[1.6]", tone.icon)}
      />
      <p
        className={cn(
          "relative m-0 text-sm font-semibold uppercase tracking-[.12em]",
          tone.eyebrow,
        )}
      >
        {door.eyebrow}
      </p>
      <h3 className="relative m-0 font-serif text-[40px] font-semibold leading-[1.1]">
        {door.title}
      </h3>
      <p
        className={cn(
          "relative m-0 max-w-[440px] text-lg leading-[1.55]",
          tone.description,
        )}
      >
        {door.description}
      </p>
      <ul className="relative m-0 mt-auto flex list-none flex-wrap gap-2 p-0">
        {door.tags.map((tag) => (
          <li
            key={tag}
            className={cn("rounded-full px-3 py-1.5 text-sm", tone.tag)}
          >
            {tag}
          </li>
        ))}
      </ul>
      <span className="relative flex items-center gap-2.5 text-lg font-semibold">
        {door.cta}
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1.5"
        >
          →
        </span>
      </span>
    </Link>
  );
}
