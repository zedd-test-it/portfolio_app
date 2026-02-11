"use client";

import { experiences } from "@/data/experience";
import { useIntersection } from "@/hooks/useIntersection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";

export const ExperienceSection = () => {
  const { ref, isVisible } = useIntersection({ threshold: 0.05 });

  return (
    <section
      id="experience"
      className="relative bg-slate-50/50 py-24 dark:bg-slate-900/50"
    >
      <div ref={ref} className="mx-auto max-w-5xl px-6">
        <SectionHeading
          title="Experience"
          subtitle="경력과 학력 사항을 소개합니다"
        />

        <div className="relative">
          {/* 데스크톱 중앙 수직선 */}
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-slate-200 dark:bg-slate-700 xl:block" />

          <div className="flex flex-col">
            {experiences.map((exp, index) => (
              <TimelineItem
                key={exp.id}
                experience={exp}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
