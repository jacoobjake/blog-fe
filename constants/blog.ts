/**
 * Copy for the public blog pages. Kept in code for phase 1, in flat,
 * serialisable shapes so phase 2 can load it from the admin instead.
 */

export type BlogIndexCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  searchLabel: string;
  allTagsLabel: string;
  loadMoreLabel: string;
  emptyLabel: string;
  noMatchLabel: string;
  startBanner: {
    eyebrow: string;
    title: string;
    cta: string;
    href: string;
  };
};

export type BlogPostCopy = {
  backLabel: string;
  previousLabel: string;
  nextLabel: string;
  exploreTitle: string;
  exploreLinks: { label: string; description: string; href: string }[];
};

export const BLOG_INDEX: BlogIndexCopy = {
  eyebrow: "The blog",
  title: "Stories & notes",
  intro:
    "Life with an olenji and two cats, and the engineering I'm thinking about.",
  searchLabel: "Search posts",
  allTagsLabel: "All",
  loadMoreLabel: "Load more posts",
  emptyLabel: "No posts yet. Check back soon.",
  noMatchLabel: "No posts match that search.",
  startBanner: {
    eyebrow: "New here?",
    title: "Start from the beginning: how a potato met an olenji",
    cta: "Read our story",
    href: "/our-story",
  },
};

export const BLOG_POST: BlogPostCopy = {
  backLabel: "All stories",
  previousLabel: "Previous",
  nextLabel: "Next",
  exploreTitle: "Keep exploring",
  exploreLinks: [
    { label: "All stories", description: "Back to the blog", href: "/blogs" },
    { label: "My work", description: "What I do as an engineer", href: "/work" },
  ],
};

/** Posts per page on the listing; the first page also supplies the featured post. */
export const BLOG_PAGE_SIZE = 13;
