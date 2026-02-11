"use client";

import { Skill } from "@/types";

type SkillBarProps = {
  skill: Skill;
  isVisible: boolean;
  delay?: number;
};

export const SkillBar = ({ skill, isVisible, delay = 0 }: SkillBarProps) => {
  return (
    <div className="group">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {skill.name}
        </span>
        <span
          className={`text-sm font-semibold text-blue-600 transition-opacity duration-500 dark:text-blue-400 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: `${delay + 400}ms` }}
        >
          {skill.level}%
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700/50">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${skill.level}%` : "0%",
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
};
