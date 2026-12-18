/**
 * Side project pages (/work/[project]). Phase 1 keeps them in code; the shapes
 * match what phase 2 will store, including the diagram JSON.
 */

import { SystemDiagramSchema, type SystemDiagram } from "@/lib/schemas/system-diagram";
import appointmentSystemDiagram from "./diagrams/appointment-system.json";
import thepotatoengineerDiagram from "./diagrams/thepotatoengineer.json";
import type { WorkLink } from "./work";

export type ProjectFact = { label: string; value: string };
export type ProjectLesson = { title: string; body: string };

export type ProjectPage = {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  links: WorkLink[];
  facts: ProjectFact[];
  architecture: { eyebrow: string; title: string; intro: string; diagram: SystemDiagram };
  /** "What I'd do differently". Left empty until there are real lessons to show. */
  lessons: ProjectLesson[];
};

export const PROJECT_PAGE_COPY = {
  backLabel: "Work · Side projects",
  backHref: "/work",
  allWorkLabel: "All work",
  lessonsEyebrow: "In hindsight",
  lessonsTitle: "What I'd do differently",
  exploreLabel: "Explore freely",
};

export const PROJECTS: ProjectPage[] = [
  {
    id: "thepotatoengineer",
    eyebrow: "Side project · 2026—now",
    title: "thepotatoengineer.com",
    summary:
      "The site you're on. A personal blog and profile I design, build and run, end to end: a Laravel API and a Next.js front end, each in its own repository.",
    links: [
      { label: "Visit the site", href: "/" },
      { label: "API source", href: "https://github.com/jacoobjake/blog-api", logo: "github" },
      { label: "Front-end source", href: "https://github.com/jacoobjake/blog-fe", logo: "github" },
    ],
    facts: [
      { label: "My role", value: "Everything: design, API, front end, hosting" },
      {
        label: "Stack",
        value: "Laravel 12 · Lighthouse GraphQL · PostgreSQL · Next.js 16 · Craft.js",
      },
      {
        label: "Hosting",
        value: "Front end on Cloudflare Workers; API on Laravel Cloud, deployed on every push to main",
      },
      { label: "Safety net", value: "116 API feature tests, including who can see which posts" },
    ],
    architecture: {
      eyebrow: "Under the hood",
      title: "How this site is built, and why",
      intro:
        "Follow a request through the system. Every step is a decision, and every decision had a cost.",
      // Parsed so a bad edit to the JSON fails the build instead of the page.
      diagram: SystemDiagramSchema.parse(thepotatoengineerDiagram),
    },
    lessons: [],
  },
  {
    id: "appointment-system",
    eyebrow: "Side project · 2026—now",
    title: "Appointment system",
    summary:
      "A booking platform for people who sell their time: staff set weekly hours per board, customers book open slots, the system keeps buffers between appointments, and billing runs itself. I built it to run my wife's business, so it handles real bookings and real billing.",
    links: [],
    facts: [
      { label: "My role", value: "Everything: design, back end, front end" },
      { label: "Stack", value: "Laravel 13 · Inertia.js · React 19 · HeroUI · Tailwind CSS" },
      {
        label: "Scope",
        value: "Availability boards, recurring and one-off bookings, public booking pages, automated invoicing and credit notes",
      },
      { label: "Safety net", value: "Around 550 feature and unit tests" },
    ],
    architecture: {
      eyebrow: "Under the hood",
      title: "How it's built, and why",
      intro:
        "Follow a booking through the system. Most of the work is deciding when a time is actually free.",
      diagram: SystemDiagramSchema.parse(appointmentSystemDiagram),
    },
    lessons: [],
  },
];

export function getProject(id: string) {
  return PROJECTS.find((project) => project.id === id);
}
