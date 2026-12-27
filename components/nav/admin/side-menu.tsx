"use client";

import Wordmark from "@/components/nav/public/wordmark";
import { useAuth } from "@/hooks/auth";
import { useAdminNav } from "@/hooks/nav";
import { getIcon } from "@/lib/resolvers/icon-resolver";
import { getAdminNavRoutes } from "@/lib/utils/admin-nav";
import { matchesRoutePattern } from "@/lib/utils/route";
import { cn } from "@heroui/react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const ADMIN_SIDE_MENU_ID = "admin-side-menu";

export default function AdminSideMenu() {
  const isSideMenuOpen = useAdminNav((state) => state.isSideMenuOpen);
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <motion.aside
      id={ADMIN_SIDE_MENU_ID}
      initial={false}
      animate={{ width: isSideMenuOpen ? 264 : 0 }}
      transition={{ duration: 0.2 }}
      inert={!isSideMenuOpen}
      className="hidden h-full shrink-0 overflow-hidden bg-surface md:block"
    >
      <div className="flex h-full w-[264px] flex-col gap-7 overflow-y-auto border-r border-border px-4 py-6">
        <div className="px-2 [&_a]:whitespace-nowrap [&_a]:text-[19px]">
          <Wordmark />
        </div>
        <nav aria-label="Admin">
          <ul className="flex flex-col gap-1">
            {getAdminNavRoutes(user).map((route) => {
              const isActive = matchesRoutePattern(pathname, route.pattern);

              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-[46px] items-center gap-3 rounded-[14px] px-3.5 no-underline transition-colors",
                      isActive
                        ? "bg-surface-secondary font-semibold text-accent-strong"
                        : "font-medium text-muted hover:text-accent-strong",
                    )}
                  >
                    <span aria-hidden="true">{getIcon(route.icon, 20)}</span>
                    {route.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </motion.aside>
  );
}
