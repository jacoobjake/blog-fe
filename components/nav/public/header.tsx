"use client";

import { PotatoToggle } from "@/components/ui/potato-buddy";
import { ThemeSwitch } from "@/components/ui/theme";
import { NAV_ROUTES } from "@/constants/routes";
import { matchesRoutePattern } from "@/lib/utils/route";
import { cn } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./mobile-menu";
import Wordmark from "./wordmark";

export const ROUND_THEME_SWITCH_CLASS =
  "size-11 rounded-full border border-border-secondary bg-surface text-foreground hover:bg-surface-secondary";

export default function PublicHeader() {
  const pathname = usePathname();
  // The landing page offers its own two doors, so its desktop header has no links.
  // Phones get the same menu button on every page, so the header lines up everywhere.
  const isLanding = pathname === "/";

  return (
    <header className="w-full">
      <div
        className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-6 px-4 py-6 sm:px-8"
      >
        <Wordmark dock />
        {isLanding ? (
          <>
            <div className="hidden items-center gap-3 md:flex">
              <PotatoToggle className={ROUND_THEME_SWITCH_CLASS} />
              <ThemeSwitch className={ROUND_THEME_SWITCH_CLASS} />
            </div>
            <MobileMenu />
          </>
        ) : (
          <>
            <nav
              aria-label="Main"
              className="hidden items-center gap-6 md:flex"
            >
              <ul className="flex items-center gap-6">
                {NAV_ROUTES.map((route) => {
                  const isActive = matchesRoutePattern(pathname, route.pattern);

                  return (
                    <li key={route.href}>
                      <Link
                        href={route.href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "block border-b-2 px-1 py-2.5 text-[17px] no-underline transition-colors",
                          isActive
                            ? "border-accent font-semibold text-accent-strong"
                            : "border-transparent font-medium text-muted hover:text-accent-strong",
                        )}
                      >
                        {route.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="flex items-center gap-3">
                <PotatoToggle className={ROUND_THEME_SWITCH_CLASS} />
                <ThemeSwitch className={ROUND_THEME_SWITCH_CLASS} />
              </div>
            </nav>
            <MobileMenu />
          </>
        )}
      </div>
    </header>
  );
}
