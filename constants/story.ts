/**
 * /our-story opening copy and photo stack. Kept in code for phase 1, in flat,
 * serialisable shapes so phase 2 can load it from the admin instead.
 */

import type { Photo } from "@/lib/types";

export type StoryLink = {
  label: string;
  href: string;
};

export type StoryPhoto = Photo & {
  caption: string;
};

export type StoryOpening = {
  eyebrow: string;
  title: string;
  intro: string;
  primaryLink: StoryLink;
  secondaryLink: StoryLink;
  photos: StoryPhoto[];
};

/** Anchor on the first block of the story, below the opening. */
export const STORY_START_ID = "story-start";

export const STORY_OPENING: StoryOpening = {
  eyebrow: "The personal me",
  title: "This is our story",
  intro:
    "Where potato meets olenji, a lockdown couldn't keep us apart, and two cats eventually took over the house.",
  primaryLink: { label: "Start reading", href: `#${STORY_START_ID}` },
  secondaryLink: { label: "Life on the blog", href: "/blogs" },
  photos: [
    {
      caption: "Potato & olenji",
      src: "/images/intro_banner.avif",
      alt: "Jake and his wife",
      placeholderLabel: "[PHOTO: US]",
    },
    {
      caption: "Jimmy",
      src: "/images/jimmy.avif",
      alt: "Jimmy, a grey tabby, stretched out on the floor",
      placeholderLabel: "[PHOTO: JIMMY]",
    },
    {
      caption: "Hachi",
      src: "/images/hachi.avif",
      alt: "Hachi, a white cat with dark ear patches, pawing a toy",
      placeholderLabel: "[PHOTO: HACHI]",
    },
    {
      caption: "The wedding",
      src: "/images/wedding.avif",
      alt: "Jake and his wife in wedding clothes, holding hands among tall pine trees",
      placeholderLabel: "[PHOTO: WEDDING]",
    },
  ],
};
