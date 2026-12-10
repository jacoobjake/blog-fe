"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { LuSearch } from "react-icons/lu";

/** Title search; submits to the `title` query param so results are linkable. */
export default function BlogSearch({ label }: { label: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const current = searchParams.get("title") ?? "";
  const [value, setValue] = useState(current);
  const [synced, setSynced] = useState(current);

  // Follow the URL when it changes elsewhere (back button, tag chip).
  if (synced !== current) {
    setSynced(current);
    setValue(current);
  }

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    const title = value.trim();

    if (title) params.set("title", title);
    else params.delete("title");

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return (
    <form role="search" onSubmit={submit} className="flex-[0_1_340px]">
      <label className="flex h-13 items-center gap-2.5 rounded-full border border-border-strong bg-surface px-4.5 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
        <LuSearch aria-hidden="true" className="size-5 shrink-0 text-text-secondary" />
        <span className="sr-only">{label}</span>
        <input
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={label}
          className="min-w-0 flex-1 border-0 bg-transparent text-base text-foreground outline-none placeholder:text-text-secondary"
        />
      </label>
    </form>
  );
}
