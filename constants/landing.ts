/**
 * Landing page copy. Phase 1 keeps it in code; the shapes are kept flat and
 * serialisable so phase 2 can load the same data from the admin-managed
 * settings without touching the components.
 */

import type { Photo } from "@/lib/types";

export type ChipTone = "default" | "potato" | "olenji" | "ink" | "outline";

export type LandingChip = {
  label: string;
  tone: ChipTone;
};

export type LandingIntro = {
  eyebrow: string;
  headline: {
    lead: string;
    emphasis: string;
    /** Ends on the word the potato icon follows. */
    trail: string;
    close: string;
  };
  bio: string;
  chips: LandingChip[];
  portrait: Photo;
  pets: Photo[];
};

export type DoorTone = "professional" | "personal";

export type LandingDoor = {
  href: string;
  tone: DoorTone;
  icon: "briefcase" | "potato";
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  cta: string;
};

export type LandingDoors = {
  heading: string;
  subheading: string;
  doors: LandingDoor[];
};

export const LANDING_INTRO: LandingIntro = {
  eyebrow: "Hello there",
  headline: {
    lead: "Hi, I'm Jake.",
    emphasis: "Builder by day,",
    trail: " potato",
    close: " always.",
  },
  bio: "I'm a software engineer based in Klang Valley. I design systems and the architecture behind them, build alongside AI agents, and still keep my hands on the keyboard for my side projects. Off the clock I'm husband to my favourite olenji and the designated human of two cats, Jimmy and Hachi.",
  chips: [
    { label: "Software engineer", tone: "default" },
    { label: "Systems & architecture", tone: "default" },
    { label: "Potato", tone: "potato" },
    { label: "+ Olenji", tone: "olenji" },
    { label: "+ Jimmy", tone: "ink" },
    { label: "+ Hachi", tone: "outline" },
  ],
  portrait: {
    src: "/images/portrait-sticker-arms.avif",
    alt: "Jake smiling with his arms out on the table, cut out like a sticker",
    width: 1086,
    height: 1100,
    placeholderLabel: "[PORTRAIT PHOTO]",
  },
  pets: [
    {
      src: "/images/hachi.avif",
      alt: "Hachi the cat",
      placeholderLabel: "[HACHI PHOTO]",
    },
    {
      src: "/images/jimmy.avif",
      alt: "Jimmy the cat",
      placeholderLabel: "[JIMMY PHOTO]",
    },
  ],
};

export const LANDING_DOORS: LandingDoors = {
  heading: "How would you like to get to know me?",
  subheading: "Pick a door. You can always come back for the other.",
  doors: [
    {
      href: "/work",
      tone: "professional",
      icon: "briefcase",
      eyebrow: "The professional me",
      title: "Work & experience",
      description:
        "What I do, what I've built, and how I like to work. Résumé, projects and ways to reach me.",
      tags: [
        "Systems design",
        "Architecture",
        "Agentic engineering",
        "PHP · Laravel",
        "Next.js · React",
      ],
      cta: "View my profile",
    },
    {
      href: "/our-story",
      tone: "personal",
      icon: "potato",
      eyebrow: "The personal me",
      title: "Our story & blog",
      description:
        "How a potato met an olenji, a lockdown that couldn't keep us apart, and the chaos Jimmy and Hachi bring. Plus everything we write since.",
      tags: ["Me", "Family", "Cats", "Blog posts"],
      cta: "Read our story",
    },
  ],
};
