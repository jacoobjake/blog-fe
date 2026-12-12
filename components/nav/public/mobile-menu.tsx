"use client";

import { PotatoToggle } from "@/components/ui/potato-buddy";
import { ThemeSwitch } from "@/components/ui/theme";
import { NAV_ROUTES } from "@/constants/routes";
import { CONTACT_EMAIL } from "@/constants/work";
import { matchesRoutePattern } from "@/lib/utils/route";
import { Button, CloseButton, cn, Modal, useOverlayState } from "@heroui/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LuArrowUpRight, LuMail } from "react-icons/lu";
import { RxHamburgerMenu } from "react-icons/rx";
import Wordmark from "./wordmark";

const ROUND_BUTTON_CLASS =
  "size-11 rounded-full border border-border-secondary bg-surface text-foreground hover:bg-surface-secondary";

/** The phone header's menu: a burlap sheet from the right with the site links and settings. */
export default function MobileMenu() {
  const { isOpen, open, close, setOpen } = useOverlayState();
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        isIconOnly
        aria-label="Open navigation menu"
        className={ROUND_BUTTON_CLASS}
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
            <div className="flex items-center justify-between gap-3 border-b border-border px-6 py-5">
              <span onClick={close} className="[&_a]:text-xl">
                <Wordmark />
              </span>
              <CloseButton
                aria-label="Close navigation menu"
                onClick={close}
                className="size-11 shrink-0 rounded-full bg-transparent text-foreground hover:bg-surface-secondary"
              />
            </div>

            <nav aria-label="Main" className="flex-1 overflow-y-auto px-6 pt-4">
              <ul className="m-0 flex list-none flex-col p-0">
                {NAV_ROUTES.map((route) => {
                  const isActive = matchesRoutePattern(pathname, route.pattern);

                  return (
                    <li key={route.href} className="border-b border-border last:border-b-0">
                      <Link
                        href={route.href}
                        onClick={close}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "group flex min-h-16 items-center justify-between gap-4 py-4 font-serif text-[30px] leading-tight no-underline transition-colors",
                          isActive
                            ? "font-semibold text-accent-strong"
                            : "font-medium text-foreground hover:text-accent-strong",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "size-2 rounded-full transition-colors",
                              isActive ? "bg-accent" : "bg-transparent",
                            )}
                          />
                          {route.label}
                        </span>
                        <LuArrowUpRight
                          aria-hidden="true"
                          className="size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex flex-col gap-4 border-t border-border bg-surface-secondary/60 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-11 items-center gap-2 text-[15px] text-foreground no-underline hover:text-accent-strong"
              >
                <LuMail aria-hidden="true" className="size-4.5 text-muted" />
                {CONTACT_EMAIL}
              </a>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13px] font-bold uppercase tracking-widest text-muted">
                  Settings
                </span>
                <div className="flex items-center gap-3">
                  <PotatoToggle className={ROUND_BUTTON_CLASS} />
                  <ThemeSwitch className={ROUND_BUTTON_CLASS} />
                </div>
              </div>
            </div>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </div>
  );
}
