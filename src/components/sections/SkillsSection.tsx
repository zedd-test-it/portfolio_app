"use client";

import { skillCategories } from "@/data/skills";
import { useIntersection } from "@/hooks/useIntersection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillBar } from "@/components/ui/SkillBar";

export const SkillsSection = () => {
  const { ref, isVisible } = useIntersection({ threshold: 0.1 });

  return (
    <section
      id="skills"
      className="relative bg-slate-50/50 py-24 dark:bg-slate-900/50"
    >
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Skills"
          subtitle="기술 역량과 숙련도를 소개합니다"
        />

        <div
          className={`grid gap-8 transition-all duration-700 ease-out md:grid-cols-2 xl:grid-cols-3 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {skillCategories.map((category, catIdx) => (
            <div
              key={category.category}
              className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-800/30"
              style={{ transitionDelay: `${catIdx * 100}ms` }}
            >
              <h3 className="mb-6 text-lg font-bold text-slate-900 dark:text-white">
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                {category.category}
              </h3>
              <div className="space-y-5">
                {category.skills.map((skill, skillIdx) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    isVisible={isVisible}
                    delay={catIdx * 100 + skillIdx * 80}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
