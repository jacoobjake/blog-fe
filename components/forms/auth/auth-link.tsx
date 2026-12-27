import Link from "next/link";
import type { ReactNode } from "react";

type AuthLinkProps = {
  href: string;
  children: ReactNode;
};

export default function AuthLink({ href, children }: AuthLinkProps) {
  return (
    <Link
      href={href}
      className="flex min-h-11 items-center self-center text-[15px] font-semibold text-accent-strong hover:underline"
    >
      {children}
    </Link>
  );
}
