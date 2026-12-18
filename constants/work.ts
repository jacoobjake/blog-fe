/**
 * /work page content. Phase 1 keeps it in code, in flat, serialisable shapes so
 * phase 2 can load the same data from the admin. Text in [BRACKETS] is still
 * waiting on real content (see "Open questions" in docs/redesign/README.md).
 */

import type { Photo } from "@/lib/types";

export type WorkLink = { label: string; href: string; logo?: "linkedin" | "github" };

export type WorkPrinciple = {
  icon: "systems" | "agents" | "code";
  title: string;
  body: string;
};

export type WorkJob = {
  id: string;
  years: string;
  role: string;
  company: string;
  summary: string;
  detail: string;
  /** Skills used in this job; only tag what was actually used there. */
  skills: string[];
  /** The current job starts expanded. */
  current?: boolean;
};

export type WorkProject = {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  /** Skills for the skill filter; may differ from the stack chips shown. */
  skills: string[];
  screenshot: Photo;
  /** Project page; the card is not a link until the page exists. */
  href?: string;
};

export type WorkContent = {
  hero: {
    eyebrow: string;
    headline: { lead: string; emphasis: string; trail: string };
    summary: string;
    portrait: Photo;
  };
  principlesTitle: string;
  principles: WorkPrinciple[];
  experience: {
    title: string;
    filterHint: string;
    showAllLabel: string;
    skills: string[];
    jobs: WorkJob[];
    education: string;
  };
  projects: {
    title: string;
    ctaLabel: string;
    items: WorkProject[];
    github: { title: string; body: string; linkLabel: string };
  };
  contact: {
    title: string;
    body: string;
  };
  personalCard: { eyebrow: string; title: string; href: string };
};

/** Domain address from the redesign plan; set up forwarding before going live. */
export const CONTACT_EMAIL = "hello@thepotatoengineer.com";

export const CONTACT_LINKS = {
  email: {
    label: "Get in touch",
    href: `mailto:${CONTACT_EMAIL}`,
  },
  linkedin: { label: "LinkedIn", href: "https://linkedin.com/in/jake-yin", logo: "linkedin" },
  github: { label: "GitHub", href: "https://github.com/jacoobjake", logo: "github" },
} satisfies Record<string, WorkLink>;

export const WORK: WorkContent = {
  hero: {
    eyebrow: "Senior full-stack developer",
    headline: {
      lead: "I design systems, ",
      emphasis: "and the architecture",
      trail: " that holds them up.",
    },
    summary:
      "Six-plus years building web products, from enterprise hospital systems to investment platforms and Web3 tooling. Mostly PHP/Laravel and React, with Node, Go and cloud infrastructure alongside. These days I lead with design and architecture, build alongside AI agents, and keep my hands on the keyboard for side projects.",
    portrait: {
      src: "/images/portrait.avif",
      alt: "Jake smiling at a wooden table, in glasses and a grey T-shirt",
      placeholderLabel: "[PORTRAIT]",
    },
  },
  principlesTitle: "How I work",
  principles: [
    {
      icon: "systems",
      title: "Systems & architecture",
      body: "Data models, service boundaries and API contracts: getting the structure right early, so the system stays easy to change later.",
    },
    {
      icon: "agents",
      title: "Agentic engineering",
      body: "On larger projects I design, specify and review, and AI agents do much of the implementation. The judgement stays with me, backed by the team standards and Git workflow I set.",
    },
    {
      icon: "code",
      title: "Hands on keyboard",
      body: "Side projects I still write by hand, to stay sharp.",
    },
  ],
  experience: {
    title: "Skills & experience",
    filterHint: "Pick a skill to see where I've used it.",
    showAllLabel: "Show all",
    skills: [
      "Laravel",
      "CakePHP",
      "Spring Boot",
      "NestJS",
      "Go",
      "Next.js · React",
      "Vue",
      "TypeScript",
      "GraphQL",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
      "AWS · Huawei Cloud",
      "Microservices",
      "CI/CD",
      "Web3",
      "Solidity",
      "Payment gateways",
    ],
    jobs: [
      {
        id: "bitzaro",
        years: "May 2026 — now",
        role: "Senior Full-Stack Developer",
        company: "Bitzaro Innovative",
        summary:
          "Leading a 7-person engineering team at a regulated crypto exchange in Indonesia.",
        detail:
          "Took on the lead role about two months after joining. Introduced the team's development lifecycle (Jira workflows, a release-based branching strategy, release workflows and peer review) to make releases frequent and predictable. Now building AI-assisted review into that workflow.",
        skills: ["Spring Boot", "Go", "Vue", "Next.js · React", "MySQL", "Redis", "Docker", "AWS · Huawei Cloud", "Microservices"],
        current: true,
      },
      {
        id: "masverse",
        years: "May 2024 — May 2026",
        role: "Senior Full-Stack Developer",
        company: "Masverse Technologies",
        summary:
          "Sole developer of a smart contract deployment platform, delivered end to end in two months.",
        detail:
          "Upgraded a Polkadot Frontier node from v1.0.0 to stable2512 in one month with AI-assisted development, and fixed a block-confirmation issue that had gone undetected on testnet. On BlockchainCert, a platform that issues official credentials as NFT-based certificates, delivered multi-page designer support in seven working days and significantly reduced operating costs. Also set the team's coding standards and Git branching strategy.",
        skills: ["Laravel", "NestJS", "Go", "Next.js · React", "MySQL", "MongoDB", "Redis", "Web3", "Solidity", "Docker", "CI/CD", "AWS · Huawei Cloud", "Microservices", "Payment gateways"],
      },
      {
        id: "volservers",
        years: "May 2022 — May 2024",
        role: "Full-Stack Developer",
        company: "Volservers",
        summary:
          "Led development of the MAA interest-scheme investment application, backend and frontend.",
        detail:
          "Also built a CMS and bookings management system: multi-branch bookings, cross-location buffers, instructor availability by branch and class type, ClassPass-style credit packages with purchase, redemption and refund flows, and sales and commission reporting.",
        skills: ["Laravel", "Vue", "MySQL", "REST APIs", "Payment gateways"],
      },
      {
        id: "strateq",
        years: "Feb 2020 — May 2022",
        role: "Software Engineer",
        company: "Strateq MSC",
        summary:
          "Promoted from trainee within six months; built modules for an enterprise hospital system.",
        detail:
          "Worked on CPOE, bed management, eMAR, appointments, stock and billing in an established Scrum sprint workflow, and was a main developer on the team that achieved US C-CDA certification in six months.",
        skills: ["CakePHP"],
      },
      {
        id: "freelance",
        years: "Ongoing",
        role: "Freelance Software Engineer",
        company: "Self-employed",
        summary: "Custom e-commerce and appointment platforms, supported over four years.",
        detail:
          "Product-to-schedule workflows, long-term maintenance for clients, and Curlec payment integrations.",
        skills: ["Laravel", "Next.js · React", "GraphQL", "MySQL", "PostgreSQL", "Payment gateways"],
      },
    ],
    education: "B.Sc. Computer Science (Software Engineering) · Universiti Malaysia Sabah · 2020",
  },
  projects: {
    title: "Side projects",
    ctaLabel: "How it's built, and why",
    items: [
      {
        id: "thepotatoengineer",
        title: "thepotatoengineer.com",
        summary:
          "This site. Laravel API with GraphQL for reads and REST for writes, role-based admin, and a Next.js front end on Cloudflare.",
        stack: ["Laravel", "GraphQL", "Next.js"],
        skills: ["Laravel", "GraphQL", "Next.js · React", "TypeScript", "REST APIs", "PostgreSQL"],
        screenshot: { src: "/images/thepotatoengineer-screenshot.avif", alt: "Screenshot of thepotatoengineer.com", placeholderLabel: "[SCREENSHOT]", width: 1600, height: 757 },
        href: "/work/thepotatoengineer",
      },
      {
        id: "appointment-system",
        title: "Appointment system",
        summary:
          "Booking platform with availability computed from weekly rules, buffer-aware overlap checks with audited overrides, public booking pages, and automated invoicing and credit notes.",
        stack: ["Laravel", "Inertia.js", "React"],
        skills: ["Laravel", "Next.js · React"],
        screenshot: { src: "/images/appointment-system-dashboard.avif", alt: "Admin dashboard of the appointment system, showing a month of bookings", placeholderLabel: "[SCREENSHOT]", width: 1600, height: 1000 },
        href: "/work/appointment-system",
      },
    ],
    github: {
      title: "More on GitHub",
      body: "Experiments, side projects and the code behind this site.",
      linkLabel: "github.com/jacoobjake",
    },
  },
  contact: {
    title: "Want to build something together?",
    body: "Got an idea, a side project or a problem worth untangling? I'm always happy to talk it through. My CV is available on request; just ask.",
  },
  personalCard: {
    eyebrow: "The personal me",
    title: "Meet the potato, the olenji, Jimmy and Hachi",
    href: "/our-story",
  },
};
