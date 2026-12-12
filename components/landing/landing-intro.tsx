import { PotatoIcon } from "@/components/ui/icons";
import Image from "next/image";
import { Chip, PhotoSlot } from "@/components/ui/contents";
import type { LandingIntro as LandingIntroContent } from "@/constants/landing";

export default function LandingIntro({
  content,
}: {
  content: LandingIntroContent;
}) {
  const { eyebrow, headline, bio, chips, portrait, pets } = content;

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-12">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-5">
          <p className="m-0 text-[15px] font-semibold uppercase tracking-[.12em] text-accent-strong">
            {eyebrow}{" "}
            <span
              aria-hidden="true"
              className="inline-block origin-[70%_80%] text-lg motion-safe:hover:animate-wave"
            >
              ✦
            </span>
          </p>
          <h1 className="m-0 font-serif text-[clamp(44px,6vw,76px)] font-bold leading-[1.05]">
            {headline.lead}
            <br />
            <span className="italic text-accent-strong">
              {headline.emphasis}
            </span>{" "}
            {/* Keeps the potato on the same line as its word. */}
            <span className="whitespace-nowrap">
              {headline.trail.trim()}
              <PotatoIcon
                aria-hidden="true"
                className="-mr-[0.04em] ml-[0.1em] inline-block size-[1em] origin-center align-middle stroke-[1.4] motion-safe:hover:animate-wave"
              />
            </span>
            {headline.close}
          </h1>
          <p className="m-0 max-w-[620px] text-xl leading-[1.6] text-muted">
            {bio}
          </p>
        </div>

        <div className="flex min-w-0 flex-[1_1_440px] justify-center">
          <div
            className={
              portrait.src
                ? "relative w-[440px] max-w-[calc(100%-2rem)] sm:max-w-full"
                : "relative h-[340px] w-[320px] max-w-full"
            }
          >
            {portrait.src ? (
              <Image
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width ?? 1086}
                height={portrait.height ?? 1100}
                sizes="(min-width: 480px) 440px, 100vw"
                preload
                className="block h-auto w-full -rotate-2"
              />
            ) : (
              <PhotoSlot
                photo={portrait}
                sizes="280px"
                className="absolute inset-[0_20px_20px_0] rounded-[28px] border-2 border-dashed border-muted bg-surface-secondary"
                placeholderClassName="p-6 text-[15px]"
              />
            )}
            {pets.slice(0, 2).map((pet, index) => (
              <PhotoSlot
                key={pet.alt}
                photo={pet}
                sizes="(min-width: 640px) 128px, 96px"
                className={
                  index === 0
                    ? "absolute -bottom-3 right-16 size-24 rounded-full border-4 border-background bg-potato dark:border-white sm:-bottom-4 sm:right-22 sm:size-32 sm:border-[5px]"
                    : "absolute -right-3 -bottom-1 size-24 rounded-full border-4 border-background bg-potato dark:border-white sm:-right-4 sm:size-32 sm:border-[5px]"
                }
                placeholderClassName="text-xs font-semibold text-highlight-foreground/70"
              />
            ))}
          </div>
        </div>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
        {chips.map((chip) => (
          <li key={chip.label}>
            <Chip tone={chip.tone}>{chip.label}</Chip>
          </li>
        ))}
      </ul>
    </section>
  );
}
