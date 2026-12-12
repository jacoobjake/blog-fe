"use client";

import type { WorkContent, WorkJob } from "@/constants/work";
import { cn } from "@heroui/styles";
import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
import { useSkillFilter, useSkillMatch } from "./skill-filter";

export const MATCH_CLASS = {
  match: "border-border-secondary bg-surface-secondary",
  dim: "border-border bg-surface opacity-40",
  none: "border-border bg-surface",
} as const;

function JobRow({
  job,
  isOpen,
  onToggle,
}: {
  job: WorkJob;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const match = useSkillMatch(job.skills);
  const detailId = `job-${job.id}-detail`;

  return (
    <li
      className={cn(
        "rounded-[20px] border motion-safe:transition-[opacity,background-color] motion-safe:duration-250",
        MATCH_CLASS[match ?? "none"],
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={detailId}
        className="relative flex w-full cursor-pointer flex-wrap items-baseline gap-x-7 gap-y-1.5 bg-transparent px-5.5 py-5 pr-14 text-left text-foreground sm:pr-5.5"
      >
        <span className="flex-[0_0_170px] text-[15px] font-semibold text-muted">
          {job.years}
        </span>
        <span className="flex min-w-0 flex-[1_1_420px] flex-col gap-1.5">
          <span className="text-xl font-bold">
            {job.role}{" "}
            <span className="font-medium text-muted">· {job.company}</span>
          </span>
          <span className="text-base leading-[1.6] text-muted">{job.summary}</span>
        </span>
        <LuChevronDown
          aria-hidden="true"
          className={cn(
            // Phones wrap the row, so the chevron pins to the top-right corner beside the dates.
            "absolute right-5 top-5 size-5.5 shrink-0 text-muted motion-safe:transition-transform motion-safe:duration-250 sm:static sm:self-center",
            isOpen && "rotate-180",
          )}
        />
      </button>
      <div
        id={detailId}
        hidden={!isOpen}
        className="flex-wrap gap-x-7 gap-y-1.5 px-5.5 pb-5.5 [&:not([hidden])]:flex"
      >
        <span aria-hidden="true" className="hidden flex-[0_0_170px] sm:block" />
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
          <p className="m-0 text-base leading-[1.65] text-muted">{job.detail}</p>
          {job.skills.length > 0 && (
            <ul aria-label="Skills used" className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {job.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-surface-secondary px-2.75 py-1.25 text-[13px] font-semibold text-muted"
                >
                  {skill}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
}

/** Skill chips that filter the job timeline, and the expandable timeline itself. */
export default function WorkExperience({
  content,
  projectSkills,
}: {
  content: WorkContent["experience"];
  /** Skills of the project cards, counted in the filter note. */
  projectSkills: string[][];
}) {
  const { skill, toggle, clear } = useSkillFilter();
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(content.jobs.map((job) => [job.id, Boolean(job.current)])),
  );

  const matches = skill
    ? [...content.jobs.map((job) => job.skills), ...projectSkills].filter((skills) =>
        skills.includes(skill),
      ).length
    : 0;

  return (
    <section id="experience" aria-labelledby="experience-heading" className="flex flex-col gap-5.5">
      <h2
        id="experience-heading"
        className="m-0 font-serif text-[clamp(30px,3.4vw,40px)] font-semibold"
      >
        {content.title}
      </h2>
      <div className="flex flex-col gap-3">
        <p className="m-0 text-base text-muted">{content.filterHint}</p>
        <div className="flex flex-wrap gap-2">
          {content.skills.map((label) => {
            const isOn = label === skill;
            return (
              <button
                key={label}
                type="button"
                onClick={() => toggle(label)}
                aria-pressed={isOn}
                className={cn(
                  "min-h-10 cursor-pointer rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
                  isOn
                    ? "border-foreground bg-foreground text-background"
                    : "border-border-secondary bg-surface text-foreground hover:bg-surface-secondary",
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
        <p aria-live="polite" className="m-0 min-h-6 text-[15px]">
          {skill && (
            <>
              <strong>
                {matches
                  ? `${skill}: ${matches} ${matches === 1 ? "match" : "matches"} highlighted`
                  : `${skill}: not tagged on any entry yet`}
              </strong>
              <button
                type="button"
                onClick={clear}
                className="ml-2 cursor-pointer bg-transparent px-1 py-2 text-[15px] font-semibold text-accent-strong underline"
              >
                {content.showAllLabel}
              </button>
            </>
          )}
        </p>
      </div>
      <ol className="m-0 flex list-none flex-col gap-2.5 p-0">
        {content.jobs.map((job) => (
          <JobRow
            key={job.id}
            job={job}
            isOpen={Boolean(open[job.id])}
            onToggle={() => setOpen((current) => ({ ...current, [job.id]: !current[job.id] }))}
          />
        ))}
      </ol>
      <p className="m-0 text-[15px] text-muted">{content.education}</p>
    </section>
  );
}
