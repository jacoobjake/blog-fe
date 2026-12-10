import { PotatoIcon } from "@/components/ui/icons";
import Link from "next/link";

export default function Wordmark() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 font-serif text-2xl font-bold text-foreground no-underline"
    >
      <PotatoIcon aria-hidden="true" className="size-8 shrink-0 stroke-[1.6]" />
      <span>
        Jake <span className="font-semibold italic">the</span> Potato
        <span className="text-accent">.</span>
      </span>
    </Link>
  );
}
