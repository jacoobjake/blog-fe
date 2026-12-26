"use client";

import { ROUND_THEME_SWITCH_CLASS } from "@/components/nav/public/header";
import Wordmark from "@/components/nav/public/wordmark";
import { ThemeSwitch } from "@/components/ui/theme";
import { useAuth } from "@/hooks/auth";
import { getIcon } from "@/lib/resolvers/icon-resolver";
import { getAdminNavRoutes } from "@/lib/utils/admin-nav";
import { matchesRoutePattern } from "@/lib/utils/route";
import { Button, CloseButton, cn, Modal, useOverlayState } from "@heroui/react";
import { buttonVariants } from "@heroui/styles";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FiLogOut, FiUser } from "react-icons/fi";
import { RxHamburgerMenu } from "react-icons/rx";
import UserInitial from "./user-initial";

const ACCOUNT_BUTTON_CLASS =
  "h-11 w-full rounded-full border border-border-secondary bg-surface text-[15px] font-semibold text-foreground hover:bg-surface-tertiary";

/** The phone header's menu: a sheet from the right with the admin links and account. */
export default function MobileMenu() {
  const { isOpen, open, close, setOpen } = useOverlayState();
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/admin/login");
  };

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        isIconOnly
        aria-label="Open navigation menu"
        className={ROUND_THEME_SWITCH_CLASS}
        onPress={open}
      >
        <RxHamburgerMenu />
      </Button>
      <Modal.Backdrop
        isOpen={isOpen}
        onOpenChange={setOpen}
        className={cn(
          "bg-foreground/30 backdrop-blur-[2px]",
          "data-entering:animate-in data-entering:fade-in-0 data-entering:duration-300",
          "data-exiting:animate-out data-exiting:fade-out-0 data-exiting:duration-300",
        )}
      >
        <Modal.Container
          className={cn(
            "data-entering:animate-in data-entering:slide-in-from-right-full data-entering:duration-400 data-entering:ease-out-quint",
            "data-exiting:animate-out data-exiting:slide-out-to-right-full data-exiting:duration-300 data-exiting:ease-out-quint",
          )}
        >
          <Modal.Dialog
            aria-label="Navigation menu"
            className="fixed inset-y-0 right-0 m-0 flex h-dvh w-[min(88vw,380px)] max-w-none flex-col gap-0 rounded-none rounded-l-[28px] border-l border-border bg-background p-0 shadow-[0_0_48px_rgba(43,31,20,0.18)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-border py-4.5 pl-5.5 pr-3">
              <span onClick={close} className="[&_a]:text-[19px]">
                <Wordmark />
              </span>
              <CloseButton
                aria-label="Close navigation menu"
                onClick={close}
                className="size-11 shrink-0 rounded-full bg-transparent text-foreground hover:bg-surface-secondary"
              />
            </div>

            <nav aria-label="Admin" className="flex-1 overflow-y-auto px-6 pt-2.5">
              <ul className="m-0 flex list-none flex-col p-0">
                {getAdminNavRoutes(user).map((route) => {
                  const isActive = matchesRoutePattern(pathname, route.pattern);

                  return (
                    <li key={route.href} className="border-b border-border">
                      <Link
                        href={route.href}
                        onClick={close}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex min-h-16 items-center gap-3.5 font-serif text-[23px] font-semibold no-underline transition-colors",
                          isActive
                            ? "text-accent-strong"
                            : "text-foreground hover:text-accent-strong",
                        )}
                      >
                        <span aria-hidden="true">{getIcon(route.icon, 22)}</span>
                        {route.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-col gap-3.5 border-t border-border bg-surface-secondary px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4.5">
              <div className="flex items-center gap-3">
                <UserInitial name={user?.name} className="size-11" />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate font-semibold text-foreground">
                    {user?.name}
                  </span>
                  <span className="truncate text-sm text-muted">
                    {user?.email}
                  </span>
                </span>
                <ThemeSwitch className={ROUND_THEME_SWITCH_CLASS} />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/admin/profile"
                  onClick={close}
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    ACCOUNT_BUTTON_CLASS,
                  )}
                >
                  <FiUser aria-hidden="true" />
                  Profile
                </Link>
                <Button
                  variant="ghost"
                  onPress={handleLogout}
                  className={ACCOUNT_BUTTON_CLASS}
                >
                  <FiLogOut aria-hidden="true" />
                  Log out
                </Button>
              </div>
            </div>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>
  );
}
