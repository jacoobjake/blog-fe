"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type SkillFilter = {
  skill: string | null;
  toggle: (skill: string) => void;
  clear: () => void;
};

const SkillFilterContext = createContext<SkillFilter | null>(null);

/** Shares the selected skill between the experience list and the project cards. */
export function SkillFilterProvider({ children }: { children: ReactNode }) {
  const [skill, setSkill] = useState<string | null>(null);

  return (
    <SkillFilterContext.Provider
      value={{
        skill,
        toggle: (next) => setSkill((current) => (current === next ? null : next)),
        clear: () => setSkill(null),
      }}
    >
      {children}
    </SkillFilterContext.Provider>
  );
}

export function useSkillFilter() {
  const context = useContext(SkillFilterContext);
  if (!context) throw new Error("useSkillFilter must be used within SkillFilterProvider");
  return context;
}

/** "match" when the filter picks this item, "dim" when it doesn't, null with no filter. */
export function useSkillMatch(skills: string[]) {
  const { skill } = useSkillFilter();
  if (!skill) return null;
  return skills.includes(skill) ? "match" : "dim";
}
