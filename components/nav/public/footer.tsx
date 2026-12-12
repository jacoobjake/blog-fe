import { LinkLabel } from "@/components/work/pill-link";
import { NAV_ROUTES } from "@/constants/routes";
import { CONTACT_EMAIL, CONTACT_LINKS, type WorkLink } from "@/constants/work";
import Link from "next/link";
import { LuMail } from "react-icons/lu";
import Wordmark from "./wordmark";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils/external-link";

const HEADING_CLASS = "m-0 text-[13px] font-bold uppercase tracking-widest text-muted";
const LINK_CLASS =
  "inline-flex min-h-11 items-center gap-2 text-[15px] text-foreground no-underline transition-colors hover:text-accent-strong";

const CONTACT: WorkLink[] = [CONTACT_LINKS.github, CONTACT_LINKS.linkedin];

export default function PublicFooter() {
  return (
    <footer className="mt-auto w-full border-t border-border">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-4 pb-10 pt-12 sm:px-8">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-10">
          <div className="flex max-w-sm flex-col gap-3">
            <Wordmark />
            <p className="m-0 text-[15px] leading-[1.6] text-muted">
              Software engineer, husband to the olenji, and designated human of Jimmy and Hachi.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-10">
            <nav aria-labelledby="footer-explore" className="flex flex-col gap-2">
              <h2 id="footer-explore" className={HEADING_CLASS}>
                Explore
              </h2>
              <ul className="m-0 flex list-none flex-col p-0">
                {NAV_ROUTES.map((route) => (
                  <li key={route.href}>
                    <Link href={route.href} className={LINK_CLASS}>
                      {route.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-2">
              <h2 className={HEADING_CLASS}>Get in touch</h2>
              <ul className="m-0 flex list-none flex-col p-0">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className={LINK_CLASS}>
                    <LuMail aria-hidden="true" className="size-5 shrink-0" />
                    {CONTACT_EMAIL}
                  </a>
                </li>
                {CONTACT.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} {...EXTERNAL_LINK_PROPS} className={LINK_CLASS}>
                      <LinkLabel link={link} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-muted">
          <p className="m-0">&copy; {new Date().getFullYear()} The Potato Engineer</p>
          <p className="m-0">
            Built with Laravel and Next.js.{" "}
            <Link href="/work/thepotatoengineer" className="font-semibold text-accent-strong no-underline hover:underline">
              How it&apos;s built
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
