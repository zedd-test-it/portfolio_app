"use client";

import { ExternalLink, Github } from "lucide-react";
import { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
  onSelect: (project: Project) => void;
  isVisible: boolean;
  delay?: number;
};

// 프로젝트별 그라디언트 색상 매핑
const gradients = [
  "from-blue-500/20 to-violet-500/20",
  "from-emerald-500/20 to-teal-500/20",
  "from-orange-500/20 to-rose-500/20",
  "from-pink-500/20 to-purple-500/20",
  "from-cyan-500/20 to-blue-500/20",
  "from-amber-500/20 to-orange-500/20",
  "from-violet-500/20 to-fuchsia-500/20",
  "from-teal-500/20 to-emerald-500/20",
];

const accentColors = [
  "from-blue-500 to-violet-500",
  "from-emerald-500 to-teal-500",
  "from-orange-500 to-rose-500",
  "from-pink-500 to-purple-500",
  "from-cyan-500 to-blue-500",
  "from-amber-500 to-orange-500",
  "from-violet-500 to-fuchsia-500",
  "from-teal-500 to-emerald-500",
];

export const ProjectCard = ({
  project,
  onSelect,
  isVisible,
  delay = 0,
}: ProjectCardProps) => {
  const gradientIdx = (project.id - 1) % gradients.length;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(project);
    }
  };

  return (
    <div
      className={`group cursor-pointer transition-all duration-700 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={() => onSelect(project)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`${project.title} 프로젝트 상세보기`}
    >
      <div className="relative overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-800/50">
        {/* 상단 그라디언트 배경 영역 */}
        <div
          className={`relative h-48 bg-gradient-to-br ${gradients[gradientIdx]} flex items-center justify-center overflow-hidden`}
        >
          {/* 장식적 기하학 요소 */}
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br opacity-30 blur-xl transition-transform duration-500 group-hover:scale-150" />
          <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-gradient-to-br opacity-20 blur-2xl transition-transform duration-500 group-hover:scale-125" />

          {/* 프로젝트 이니셜 */}
          <span
            className={`bg-gradient-to-br ${accentColors[gradientIdx]} bg-clip-text text-5xl font-black text-transparent transition-transform duration-300 group-hover:scale-110`}
          >
            {project.title.charAt(0)}
          </span>

          {/* 호버 오버레이 */}
          <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} GitHub 저장소`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
              >
                <Github size={18} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} 라이브 데모`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        {/* 카드 본문 */}
        <div className="p-5">
          <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <p className="mb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
