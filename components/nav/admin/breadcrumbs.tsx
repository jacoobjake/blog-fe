"use client";

import { useAuth } from "@/hooks/auth";
import { getAdminNavRoutes } from "@/lib/utils/admin-nav";
import { generateCrumbs } from "@/lib/utils/route";
import { Breadcrumbs } from "@heroui/react";
import { usePathname } from "next/navigation";

/** Detail pages end in a slug or an id, so they get a readable label instead. */
function getDetailLabel(pathname: string) {
  if (/^\/admin\/blogs\/[^/]+$/.test(pathname)) {
    return "Details";
  }

  if (/^\/admin\/authors\/(?!create$)[^/]+$/.test(pathname)) {
    return "Edit";
  }
}

export default function AdminBreadcrumbs() {
  const pathname = usePathname();
  const { user } = useAuth();
  const detailLabel = getDetailLabel(pathname);
  const crumbs = generateCrumbs(pathname, getAdminNavRoutes(user), {
    labelOverrides: detailLabel ? { [pathname]: detailLabel } : undefined,
  }).filter((crumb) => crumb.href !== "/admin" || pathname === "/admin");

  return (
    <Breadcrumbs>
      {crumbs.map((crumb, index) => (
        <Breadcrumbs.Item
          key={crumb.href}
          href={index < crumbs.length - 1 ? crumb.href : undefined}
        >
          {crumb.label}
        </Breadcrumbs.Item>
      ))}
    </Breadcrumbs>
  );
}
