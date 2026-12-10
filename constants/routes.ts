export type RouteConfig = {
  href: string;
  label: string;
  icon: string;
  pattern: string; // Can be a simple string or regex pattern string
};

/** Public header links; the wordmark links home, so Home is not listed. */
export const NAV_ROUTES: RouteConfig[] = [
  {
    href: "/work",
    label: "Work",
    icon: "LuBriefcase",
    // Matches /work and /work/[project]
    pattern: "^/work(/.*)?$",
  },
  {
    href: "/our-story",
    label: "Our story",
    icon: "LuHeart",
    pattern: "^/our-story$",
  },
  {
    href: "/blogs",
    label: "Blog",
    icon: "LuBook",
    // Matches /blogs and /blogs/[slug]
    pattern: "^/blogs(/.*)?$",
  },
];

/** Public root; kept out of NAV_ROUTES and used as the first breadcrumb. */
export const PUBLIC_HOME_ROUTE: RouteConfig = {
  href: "/",
  label: "Home",
  icon: "IoHome",
  pattern: "^/$",
};

export const ADMIN_NAV_ROUTES: RouteConfig[] = [
  {
    href: "/admin",
    label: "Dashboard",
    icon: "IoHome",
    pattern: "^/admin$", // Exact match only (won't match /admin/blogs)
  },
  {
    href: "/admin/blogs",
    label: "Blogs",
    icon: "LuBook",
    // Matches:
    // - /admin/blogs (exact)
    // - /admin/blogs/[slug] (view blog)
    // - /admin/blogs/edit/[slug] (edit blog)
    // - /admin/blogs/create (create blog)
    // Regex pattern: matches /admin/blogs and any sub-paths
    pattern: "^/admin/blogs(/.*)?$",
  },
];
