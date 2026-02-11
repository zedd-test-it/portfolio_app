"use client";

import { ArrowDown, FolderOpen, Download } from "lucide-react";
import { profile } from "@/data/profile";
import { TypingEffect } from "@/components/ui/TypingEffect";

export const HeroSection = () => {
  const handleScrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/50 to-violet-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />

      {/* 장식 요소: 원형 그라디언트 블러 */}
      <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-600/10" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-violet-400/10 blur-3xl dark:bg-violet-600/10" />

      {/* 격자 패턴 */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]" />

      {/* 메인 콘텐츠 */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* 인사말 */}
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 md:text-base">
          안녕하세요, 저는
        </p>

        {/* 이름 */}
        <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-7xl">
          {profile.name}
          <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
            .
          </span>
        </h1>

        {/* 타이핑 효과 직함 */}
        <div className="mb-8 h-12 text-2xl font-bold text-slate-600 dark:text-slate-300 md:h-14 md:text-4xl">
          <TypingEffect texts={profile.typingTexts} />
        </div>

        {/* 한 줄 소개 */}
        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-slate-500 dark:text-slate-400">
          깔끔한 코드와 직관적인 인터페이스로
          <br className="hidden sm:block" />
          더 나은 디지털 경험을 만들어 갑니다.
        </p>

        {/* CTA 버튼 */}
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <button
            onClick={handleScrollToProjects}
            aria-label="프로젝트 섹션으로 이동"
            tabIndex={0}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            <FolderOpen size={18} />
            프로젝트 보기
          </button>
          <a
            href="#contact"
            aria-label="이력서 다운로드"
            tabIndex={0}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-8 py-3.5 text-sm font-semibold text-slate-700 backdrop-blur-sm transition-all duration-300 hover:border-slate-400 hover:bg-white hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Download size={18} />
            이력서 다운로드
          </a>
        </div>
      </div>

      {/* 스크롤 유도 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <button
          onClick={() =>
            document
              .getElementById("about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          aria-label="아래로 스크롤"
          tabIndex={0}
          className="flex animate-bounce flex-col items-center gap-1 text-slate-400 transition-colors hover:text-blue-500 dark:text-slate-500 dark:hover:text-blue-400"
        >
          <span className="text-xs font-medium">Scroll</span>
          <ArrowDown size={16} />
        </button>
      </div>
    </section>
  );
};
