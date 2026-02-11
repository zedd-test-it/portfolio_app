"use client";

import { Briefcase, GraduationCap } from "lucide-react";
import { Experience } from "@/types";

type TimelineItemProps = {
  experience: Experience;
  index: number;
  isVisible: boolean;
};

export const TimelineItem = ({
  experience,
  index,
  isVisible,
}: TimelineItemProps) => {
  const isLeft = index % 2 === 0;
  const Icon = experience.type === "education" ? GraduationCap : Briefcase;

  return (
    <div
      className={`relative flex w-full items-start transition-all duration-700 ease-out ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* 데스크톱: 좌/우 교대 배치 */}
      <div className="hidden w-full grid-cols-[1fr_auto_1fr] gap-6 xl:grid">
        {/* 좌측 콘텐츠 */}
        <div className={isLeft ? "" : "order-3"}>
          {isLeft && <TimelineCard experience={experience} />}
        </div>

        {/* 중앙 라인 + 아이콘 */}
        <div className="relative flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-violet-500 text-white shadow-md dark:border-slate-900">
            <Icon size={18} />
          </div>
          <div className="h-full w-0.5 bg-slate-200 dark:bg-slate-700" />
        </div>

        {/* 우측 콘텐츠 */}
        <div className={isLeft ? "order-3" : ""}>
          {!isLeft && <TimelineCard experience={experience} />}
        </div>
      </div>

      {/* 모바일/태블릿: 좌측 단일 라인 */}
      <div className="grid w-full grid-cols-[auto_1fr] gap-5 xl:hidden">
        <div className="relative flex flex-col items-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-blue-500 to-violet-500 text-white shadow-md dark:border-slate-900">
            <Icon size={16} />
          </div>
          <div className="h-full w-0.5 bg-slate-200 dark:bg-slate-700" />
        </div>
        <div className="pb-10">
          <TimelineCard experience={experience} />
        </div>
      </div>
    </div>
  );
};

const TimelineCard = ({ experience }: { experience: Experience }) => {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-800/50">
      <span className="mb-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
        {experience.period}
      </span>
      <h3 className="mb-1 text-lg font-bold text-slate-900 dark:text-white">
        {experience.company}
      </h3>
      <p className="mb-3 text-sm font-medium text-violet-600 dark:text-violet-400">
        {experience.position}
      </p>
      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
        {experience.description}
      </p>
    </div>
  );
};
