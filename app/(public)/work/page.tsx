import { PhotoSlot } from "@/components/ui/contents";
import { SkillFilterProvider } from "@/components/work/skill-filter";
import WorkExperience from "@/components/work/work-experience";
import { LinkLabel, PILL_CLASS, PILL_VARIANT } from "@/components/work/pill-link";
import WorkProjects from "@/components/work/work-projects";
import { CONTACT_LINKS, WORK, type WorkPrinciple } from "@/constants/work";
import { cn } from "@heroui/styles";
import Link from "next/link";
import type { IconType } from "react-icons";
import { LuCodeXml, LuNetwork, LuSparkles } from "react-icons/lu";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils/external-link";

const SECTION_CLASS = "mx-auto w-full max-w-[1200px] px-4 sm:px-8";
const PRINCIPLE_ICONS: Record<WorkPrinciple["icon"], IconType> = {
  systems: LuNetwork,
  agents: LuSparkles,
  code: LuCodeXml,
};
export default function WorkPage() {
  const { hero, principles, experience, projects, contact, personalCard } = WORK;

  return (
    <main className="flex w-full flex-col gap-20 pb-18 pt-6">
      <section className={SECTION_CLASS}>
        <div className="flex flex-wrap items-center gap-10">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4.5">
            <p className="m-0 text-sm font-semibold uppercase tracking-[.12em] text-accent-strong">
              {hero.eyebrow}
            </p>
            <h1 className="m-0 font-serif text-[clamp(40px,5vw,64px)] font-bold leading-[1.08]">
              {hero.headline.lead}
              <span className="italic text-accent-strong">{hero.headline.emphasis}</span>
              {hero.headline.trail}
            </h1>
            <p className="m-0 max-w-[640px] text-[19px] leading-[1.65] text-muted">
              {hero.summary}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <a href={CONTACT_LINKS.email.href} className={cn(PILL_CLASS, PILL_VARIANT.solid)}>
                {CONTACT_LINKS.email.label}
              </a>
              {[CONTACT_LINKS.linkedin, CONTACT_LINKS.github].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  {...EXTERNAL_LINK_PROPS}
                  className={cn(PILL_CLASS, PILL_VARIANT.outline)}
                >
                  <LinkLabel link={link} />
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-[1_1_260px] justify-center">
            <PhotoSlot
              photo={hero.portrait}
              sizes="260px"
              className="h-75 w-65 rounded-[28px] bg-surface-secondary"
              placeholderClassName="text-sm font-semibold tracking-[.08em]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className={SECTION_CLASS}>
        <div className="flex flex-col gap-6">
          <h2
            id="principles-heading"
            className="m-0 text-sm font-semibold uppercase tracking-[.12em] text-accent-strong"
          >
            {WORK.principlesTitle}
          </h2>
          <div className="flex flex-wrap gap-5">
            {principles.map((principle) => {
              const Icon = PRINCIPLE_ICONS[principle.icon];
              return (
                <div
                  key={principle.title}
                  className="flex min-w-0 flex-[1_1_300px] flex-col gap-3 rounded-3xl border border-border bg-surface p-7"
                >
                  <Icon aria-hidden="true" className="size-9 text-accent-strong" />
                  <h3 className="m-0 text-[21px] font-bold">{principle.title}</h3>
                  <p className="m-0 text-base leading-[1.6] text-muted">{principle.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SkillFilterProvider>
        <div className={SECTION_CLASS}>
          <WorkExperience
            content={experience}
            projectSkills={projects.items.map((project) => project.skills)}
          />
        </div>
        <div className={SECTION_CLASS}>
          <WorkProjects content={projects} />
        </div>
      </SkillFilterProvider>

      <section aria-labelledby="contact-heading" className={SECTION_CLASS}>
        <div className="flex flex-wrap gap-5">
          <div className="flex min-w-0 flex-[2_1_480px] flex-col gap-4 rounded-[28px] bg-inverse p-6 text-inverse-foreground sm:p-10">
            <h2 id="contact-heading" className="m-0 font-serif text-[clamp(28px,3vw,36px)] font-semibold">
              {contact.title}
            </h2>
            <p className="m-0 text-[17px] leading-[1.6] text-inverse-muted">{contact.body}</p>
            <div className="flex flex-wrap gap-3">
              <a href={CONTACT_LINKS.email.href} className={cn(PILL_CLASS, "border-accent bg-accent font-bold text-accent-foreground hover:bg-accent-foreground hover:text-accent")}>
                {CONTACT_LINKS.email.label}
              </a>
              {[CONTACT_LINKS.linkedin, CONTACT_LINKS.github].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  {...EXTERNAL_LINK_PROPS}
                  className={cn(PILL_CLASS, "border-inverse-muted/40 text-inverse-foreground hover:border-inverse-foreground hover:bg-inverse-foreground hover:text-inverse")}
                >
                  <LinkLabel link={link} />
                </a>
              ))}
            </div>
          </div>
          <Link
            href={personalCard.href}
            className="flex min-w-0 flex-[1_1_280px] flex-col justify-end gap-2.5 rounded-[28px] bg-potato p-8 text-highlight-foreground no-underline motion-safe:transition-[transform,box-shadow] motion-safe:duration-250 hover:shadow-[0_18px_36px_-20px_rgba(43,31,20,.45)] motion-safe:hover:-translate-y-[3px]"
          >
            <p className="m-0 text-sm font-semibold uppercase tracking-[.12em]">{personalCard.eyebrow}</p>
            <span className="font-serif text-[26px] font-semibold">
              {personalCard.title} <span aria-hidden="true">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
