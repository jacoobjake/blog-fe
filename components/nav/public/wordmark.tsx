import { PotatoIcon } from "@/components/ui/icons";
import { PotatoDock } from "@/components/ui/potato-buddy";
import Link from "next/link";

/**
 * The site name with its potato. With `dock` (the header), the potato is the walking
 * buddy: it sits here at the top of the page and hops out to roam once you scroll.
 */
export default function Wordmark({ dock = false }: { dock?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 font-serif text-2xl font-bold text-foreground no-underline"
    >
      {dock ? (
        <PotatoDock className="w-10" />
      ) : (
        <PotatoIcon aria-hidden="true" className="size-8 shrink-0 stroke-[1.6]" />
      )}
      <span>
        <span className="font-semibold italic">The</span> Potato Engineer
        <span className="text-accent">.</span>
      </span>
    </Link>
  );
}
