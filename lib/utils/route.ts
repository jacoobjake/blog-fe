import { RouteConfig } from "@/constants/routes";

/**
 * Checks if the current pathname matches the route pattern
 * @param pathname - The current pathname from usePathname() or router
 * @param pattern - The pattern to match against. Can be:
 *   - A string for exact/prefix matching (e.g., "/admin/blogs")
 *   - A regex string for complex patterns (e.g., "^/admin/blogs(/.*)?$")
 * @returns boolean indicating if the pathname matches the pattern
 */
export function matchesRoutePattern(
  pathname: string,
  pattern: string | RegExp,
): boolean {
  // If pattern is already a RegExp, use it directly
  if (pattern instanceof RegExp) {
    return pattern.test(pathname);
  }

  // Check if the pattern string looks like a regex (starts with ^ or contains regex special chars)
  const isRegexPattern =
    pattern.startsWith("^") ||
    pattern.includes("(") ||
    pattern.includes("[") ||
    pattern.includes(".*");

  if (isRegexPattern) {
    try {
      const regex = new RegExp(pattern);
      return regex.test(pathname);
    } catch (e) {
      console.error(`Invalid regex pattern: ${pattern}`, e);
      return false;
    }
  }

  // String pattern matching
  // Exact match
  if (pathname === pattern) {
    return true;
  }

  // Check if pathname starts with pattern (for nested routes)
  // e.g., pattern "/admin/blogs" matches "/admin/blogs/123" or "/admin/blogs/edit/456"
  if (pathname.startsWith(pattern + "/")) {
    return true;
  }

  return false;
}

export type Crumb = {
  label: string;
  href: string;
};

function formatSegmentLabel(segment: string) {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function generateCrumbs(
  pathname: string,
  routes: RouteConfig[],
  options?: {
    /** Override labels for specific hrefs (e.g. blog title on detail pages). */
    labelOverrides?: Record<string, string>;
    /** Root route, prepended as the first crumb on every path except itself. */
    home?: RouteConfig;
  },
): Crumb[] {
  const home = options?.home;
  const crumbs: Crumb[] = [];
  const parts = pathname.split("/").filter(Boolean);

  for (let i = 0; i < parts.length; i++) {
    const href = "/" + parts.slice(0, i + 1).join("/");
    const exactRoute = routes.find((route) => route.href === href);

    if (exactRoute) {
      if (!crumbs.some((crumb) => crumb.href === href)) {
        crumbs.push({ label: exactRoute.label, href });
      }
      continue;
    }

    const isLeafSegment = i === parts.length - 1;
    if (!isLeafSegment) {
      continue;
    }

    const parentHref = i > 0 ? "/" + parts.slice(0, i).join("/") : "/";
    const hasParent =
      parentHref === home?.href ||
      routes.some(
        (route) =>
          route.href === parentHref ||
          matchesRoutePattern(parentHref, route.pattern),
      );

    if (!hasParent) {
      continue;
    }

    crumbs.push({
      label: options?.labelOverrides?.[href] ?? formatSegmentLabel(parts[i]),
      href,
    });
  }

  if (
    home &&
    pathname !== home.href &&
    !crumbs.some((crumb) => crumb.href === home.href)
  ) {
    crumbs.unshift({ label: home.label, href: home.href });
  }

  return crumbs;
}
