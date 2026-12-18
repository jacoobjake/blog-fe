"use client";

import { PhotoSlot } from "@/components/ui/contents";
import { CONTACT_LINKS, type WorkContent, type WorkProject } from "@/constants/work";
import { cn } from "@heroui/styles";
import Link from "next/link";
import { LuCodeXml } from "react-icons/lu";
import { useSkillMatch } from "./skill-filter";
import { MATCH_CLASS } from "./work-experience";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils/external-link";

const CARD_CLASS = "flex min-w-0 flex-[1_1_340px] flex-col overflow-hidden rounded-3xl border text-foreground no-underline";
const HOVER_CLASS =
  "motion-safe:transition-[transform,box-shadow,opacity] motion-safe:duration-250 hover:shadow-[0_18px_36px_-20px_rgba(43,31,20,.45)] motion-safe:hover:-translate-y-[3px]";

function ProjectCard({ project, ctaLabel }: { project: WorkProject; ctaLabel: string }) {
  const match = useSkillMatch(project.skills);
  const body = (
    <>
      <PhotoSlot
        photo={project.screenshot}
        sizes="(min-width: 1200px) 380px, 100vw"
        className="h-45 shrink-0 bg-surface-secondary"
        imageClassName="object-top"
        placeholderClassName="text-sm font-semibold tracking-[.08em]"
      />
      {/* Space-between pins the chips and link to the bottom, so they line up across cards. */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex flex-col gap-2.5">
          <h3 className="m-0 text-[21px] font-bold">{project.title}</h3>
          <p className="m-0 text-base leading-[1.6] text-muted">{project.summary}</p>
        </div>
        <div className="flex flex-col gap-3.5">
          {project.stack.length > 0 && (
            <ul aria-label="Stack" className="m-0 flex list-none flex-wrap gap-2 p-0">
              {project.stack.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
          {project.href && (
            <span className="text-base font-bold text-accent-strong">
              {ctaLabel} <span aria-hidden="true">→</span>
            </span>
          )}
        </div>
      </div>
    </>
  );
  const className = cn(CARD_CLASS, MATCH_CLASS[match ?? "none"], project.href && HOVER_CLASS);

  return project.href ? (
    <Link href={project.href} className={className}>
      {body}
    </Link>
  ) : (
    <article className={className}>{body}</article>
  );
}

export default function WorkProjects({ content }: { content: WorkContent["projects"] }) {
  return (
    <section aria-labelledby="projects-heading" className="flex flex-col gap-5">
      <h2
        id="projects-heading"
        className="m-0 font-serif text-[clamp(30px,3.4vw,40px)] font-semibold"
      >
        {content.title}
      </h2>
      <div className="flex flex-wrap gap-5">
        {content.items.map((project) => (
          <ProjectCard key={project.id} project={project} ctaLabel={content.ctaLabel} />
        ))}
        <a
          href={CONTACT_LINKS.github.href}
          {...EXTERNAL_LINK_PROPS}
          className={cn(
            "flex min-h-75 min-w-0 flex-[1_1_340px] flex-col justify-end gap-2.5 rounded-3xl bg-inverse p-7 text-inverse-foreground no-underline",
            HOVER_CLASS,
          )}
        >
          <LuCodeXml aria-hidden="true" className="size-10 text-accent" />
          <h3 className="m-0 text-[21px] font-bold">{content.github.title}</h3>
          <p className="m-0 text-base leading-[1.6] text-inverse-muted">{content.github.body}</p>
          <span className="text-base font-semibold text-accent">
            {content.github.linkLabel} <span aria-hidden="true">→</span>
          </span>
        </a>
      </div>
    </section>
  );
}
