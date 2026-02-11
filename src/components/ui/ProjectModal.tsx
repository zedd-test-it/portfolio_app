"use client";

import { useEffect } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { Project } from "@/types";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  // ESC 키로 닫기 + 스크롤 잠금
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 백드롭 */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 모달 콘텐츠 */}
      <div
        className="relative z-10 w-full max-w-2xl animate-modal-enter overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} 프로젝트 상세`}
      >
        {/* 헤더 영역 */}
        <div className="relative bg-gradient-to-br from-blue-600 to-violet-600 px-8 py-10">
          <button
            onClick={onClose}
            aria-label="모달 닫기"
            tabIndex={0}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/20 hover:text-white"
          >
            <X size={20} />
          </button>
          <h2 className="text-2xl font-bold text-white">{project.title}</h2>
          <p className="mt-1 text-sm text-blue-100">{project.role}</p>
        </div>

        {/* 본문 */}
        <div className="max-h-[60vh] overflow-y-auto p-8">
          <p className="mb-6 leading-relaxed text-slate-700 dark:text-slate-300">
            {project.detailedDescription}
          </p>

          {/* 기술 스택 */}
          <div className="mb-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              기술 스택
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 링크 */}
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Github size={16} />
                GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
