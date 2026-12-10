import { Chip } from "@/components/ui/contents";
import type { LandingIntro as LandingIntroContent } from "@/constants/landing";
import PhotoSlot from "./photo-slot";

export default function LandingIntro({
  content,
}: {
  content: LandingIntroContent;
}) {
  const { eyebrow, headline, bio, chips, portrait, pets } = content;

  return (
    <section className="flex flex-wrap items-center gap-12">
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
          <span className="italic text-accent-strong">{headline.emphasis}</span>
          {headline.trail}
        </h1>
        <p className="m-0 max-w-[620px] text-xl leading-[1.6] text-text-secondary">
          {bio}
        </p>
        <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
          {chips.map((chip) => (
            <li key={chip.label}>
              <Chip tone={chip.tone}>{chip.label}</Chip>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-[1_1_300px] justify-center">
        <div className="relative h-[340px] w-[300px] max-w-full">
          <div
            aria-hidden="true"
            className="absolute inset-[20px_0_0_20px] rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-potato"
          />
          <PhotoSlot
            photo={portrait}
            sizes="280px"
            className="absolute inset-[0_20px_20px_0] rounded-[28px] border-2 border-dashed border-muted bg-surface-secondary"
            placeholderClassName="p-6 text-[15px]"
          />
          {pets.slice(0, 2).map((pet, index) => (
            <PhotoSlot
              key={pet.alt}
              photo={pet}
              sizes="92px"
              className={
                index === 0
                  ? "absolute -bottom-3.5 right-16 size-[92px] rounded-full border-4 border-background bg-potato"
                  : "absolute -right-2.5 bottom-2 size-[92px] rounded-full border-4 border-background bg-potato"
              }
              placeholderClassName="text-xs font-semibold text-highlight-foreground/70"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
