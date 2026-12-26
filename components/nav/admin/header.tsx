"use client";

import { ROUND_THEME_SWITCH_CLASS } from "@/components/nav/public/header";
import Wordmark from "@/components/nav/public/wordmark";
import { ThemeSwitch } from "@/components/ui/theme";
import { useAdminNav } from "@/hooks/nav";
import { Button } from "@heroui/react";
import { LuPanelLeft } from "react-icons/lu";
import AdminAccountMenu from "./account-menu";
import AdminBreadcrumbs from "./breadcrumbs";
import MobileMenu from "./mobile-menu";
import { ADMIN_SIDE_MENU_ID } from "./side-menu";

export default function AdminHeader() {
  const isSideMenuOpen = useAdminNav((state) => state.isSideMenuOpen);
  const setIsSideMenuOpen = useAdminNav((state) => state.setIsSideMenuOpen);

  return (
    <header className="shrink-0 md:border-b md:border-border">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 md:hidden">
        <span className="[&_a]:text-xl">
          <Wordmark />
        </span>
        <MobileMenu />
      </div>
      <div className="hidden items-center gap-3 px-10 py-4 md:flex">
        <Button
          variant="ghost"
          isIconOnly
          aria-label={isSideMenuOpen ? "Hide sidebar" : "Show sidebar"}
          aria-expanded={isSideMenuOpen}
          aria-controls={ADMIN_SIDE_MENU_ID}
          className={ROUND_THEME_SWITCH_CLASS}
          onPress={() => setIsSideMenuOpen(!isSideMenuOpen)}
        >
          <LuPanelLeft />
        </Button>
        <div className="min-w-0 flex-1">
          <AdminBreadcrumbs />
        </div>
        <ThemeSwitch className={ROUND_THEME_SWITCH_CLASS} />
        <AdminAccountMenu />
      </div>
    </header>
  );
}
