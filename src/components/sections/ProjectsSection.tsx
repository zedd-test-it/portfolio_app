"use client";

import { useState, useMemo } from "react";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import { useIntersection } from "@/hooks/useIntersection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectModal } from "@/components/ui/ProjectModal";

const CATEGORIES = ["All", "Web", "Mobile", "Design"];
const INITIAL_COUNT = 6;

export const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { ref, isVisible } = useIntersection({ threshold: 0.05 });

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const displayedProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, INITIAL_COUNT);

  const handleFilterChange = (category: string) => {
    setActiveFilter(category);
    setShowAll(false);
  };

  return (
    <section id="projects" className="relative bg-white py-24 dark:bg-slate-950">
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Projects"
          subtitle="주요 프로젝트를 소개합니다"
        />

        {/* 필터 탭 */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilterChange(cat)}
              aria-label={`${cat} 카테고리 필터`}
              tabIndex={0}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                activeFilter === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 프로젝트 그리드 */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {displayedProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              isVisible={isVisible}
              delay={idx * 100}
            />
          ))}
        </div>

        {/* 더 보기 버튼 */}
        {!showAll && filteredProjects.length > INITIAL_COUNT && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll(true)}
              tabIndex={0}
              aria-label="더 많은 프로젝트 보기"
              className="rounded-full border border-slate-300 px-8 py-3 text-sm font-medium text-slate-600 transition-all duration-200 hover:border-blue-300 hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-blue-700 dark:hover:text-blue-400"
            >
              더 보기
            </button>
          </div>
        )}
      </div>

      {/* 프로젝트 상세 모달 */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
