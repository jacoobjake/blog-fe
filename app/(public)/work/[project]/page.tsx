import { LinkLabel, PILL_CLASS, PILL_VARIANT } from "@/components/work/pill-link";
import SystemDiagram from "@/components/work/system-diagram";
import { getProject, PROJECT_PAGE_COPY, PROJECTS } from "@/constants/projects";
import { WORK } from "@/constants/work";
import { cn } from "@heroui/styles";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { EXTERNAL_LINK_PROPS, isExternalHref } from "@/lib/utils/external-link";

const SECTION_CLASS = "mx-auto w-full max-w-[1200px] px-4 sm:px-8";
const LABEL_CLASS = "text-[13px] font-bold uppercase tracking-widest text-muted";
const EYEBROW_CLASS = "m-0 text-sm font-semibold uppercase tracking-[.12em]";
const H2_CLASS = "m-0 font-serif text-[clamp(30px,3.4vw,40px)] font-semibold";

type Props = { params: Promise<{ project: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ project: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).project);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).project);
  if (!project) notFound();

  const { architecture, lessons } = project;
  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[index + 1];
  // The same screenshot as the project's card on /work.
  const screenshot = WORK.projects.items.find((item) => item.id === project.id)?.screenshot;

  return (
    <main className="flex w-full flex-col gap-18 pb-18 pt-4">
      <section className={SECTION_CLASS}>
        <div className="flex flex-col gap-5">
          <Link
            href={PROJECT_PAGE_COPY.backHref}
            className="self-start py-2.5 text-base font-semibold text-accent-strong no-underline hover:underline"
          >
            <span aria-hidden="true">← </span>
            {PROJECT_PAGE_COPY.backLabel}
          </Link>
          <p className={cn(EYEBROW_CLASS, "text-accent-strong")}>{project.eyebrow}</p>
          <h1 className="m-0 font-serif text-[clamp(40px,5vw,64px)] font-bold leading-[1.08]">
            {/* A domain is one long word; let it break before a dot so it fits a phone. */}
            {project.title.split(/(?=\.)/).map((part, i) => (
              <Fragment key={i}>
                {i > 0 && <wbr />}
                {part}
              </Fragment>
            ))}
          </h1>
          <p className="m-0 max-w-[760px] text-xl leading-[1.6] text-muted">{project.summary}</p>
          <div className="flex flex-wrap gap-3">
            {project.links.map((link, i) => {
              const className = cn(PILL_CLASS, i === 0 ? PILL_VARIANT.solid : PILL_VARIANT.outline);
              return link.href.startsWith("/") ? (
                <Link key={link.href} href={link.href} className={className}>
                  <LinkLabel link={link} />
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  {...(isExternalHref(link.href) ? EXTERNAL_LINK_PROPS : {})}
                  className={className}
                >
                  <LinkLabel link={link} />
                </a>
              );
            })}
          </div>
          <dl className="m-0 mt-2 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-x-8 gap-y-5 border-t border-border pt-6">
            {project.facts.map((fact) => (
              <div key={fact.label} className="flex min-w-0 flex-col gap-1.5">
                <dt className={LABEL_CLASS}>{fact.label}</dt>
                <dd className="m-0 text-base leading-normal">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {screenshot?.src && (
        <section className={SECTION_CLASS}>
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width ?? 1600}
            height={screenshot.height ?? 1000}
            sizes="(min-width: 1200px) 1136px, 100vw"
            className="block h-auto w-full rounded-[28px] border border-border"
          />
        </section>
      )}

      <section id="architecture" aria-labelledby="architecture-heading" className={SECTION_CLASS}>
        <div className="flex flex-col gap-5.5">
          <div className="flex flex-col gap-2">
            <p className={cn(EYEBROW_CLASS, "text-accent-strong")}>{architecture.eyebrow}</p>
            <h2 id="architecture-heading" className={H2_CLASS}>
              {architecture.title}
            </h2>
            <p className="m-0 max-w-[720px] text-[17px] leading-[1.6] text-muted">
              {architecture.intro}
            </p>
          </div>
          <SystemDiagram diagram={architecture.diagram} exploreLabel={PROJECT_PAGE_COPY.exploreLabel} />
        </div>
      </section>

      {lessons.length > 0 && (
        <section aria-labelledby="lessons-heading" className={SECTION_CLASS}>
          <div className="flex flex-col gap-5.5">
            <div className="flex flex-col gap-2">
              <p className={cn(EYEBROW_CLASS, "text-rust")}>{PROJECT_PAGE_COPY.lessonsEyebrow}</p>
              <h2 id="lessons-heading" className={H2_CLASS}>
                {PROJECT_PAGE_COPY.lessonsTitle}
              </h2>
            </div>
            <ol className="m-0 flex list-none flex-wrap gap-5 p-0">
              {lessons.map((lesson, i) => (
                <li
                  key={lesson.title}
                  className="flex min-w-0 flex-[1_1_320px] flex-col gap-2.5 rounded-3xl border border-border bg-surface p-6.5"
                >
                  <span aria-hidden="true" className="font-serif text-[34px] font-semibold leading-none text-rust">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="m-0 text-[19px] font-bold">{lesson.title}</h3>
                  <p className="m-0 text-base leading-[1.6] text-muted">{lesson.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <nav aria-label="More work" className={SECTION_CLASS}>
        <div className="flex flex-wrap justify-between gap-4 border-t border-border pt-7">
          {[
            { label: "Back", title: `← ${PROJECT_PAGE_COPY.allWorkLabel}`, href: PROJECT_PAGE_COPY.backHref, end: false },
            ...(next ? [{ label: "Next project", title: `${next.title} →`, href: `/work/${next.id}`, end: true }] : []),
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-w-0 flex-[1_1_280px] flex-col gap-1.5 rounded-[22px] border border-border bg-surface px-6 py-5.5 text-foreground no-underline hover:border-border-secondary",
                item.end && "text-right",
              )}
            >
              <span className={LABEL_CLASS}>{item.label}</span>
              <span className="text-[19px] font-bold">{item.title}</span>
            </Link>
          ))}
        </div>
      </nav>
    </main>
  );
}
