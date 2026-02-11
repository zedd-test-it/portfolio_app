"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { profile } from "@/data/profile";
import { useIntersection } from "@/hooks/useIntersection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const AboutSection = () => {
  const { ref, isVisible } = useIntersection();

  return (
    <section id="about" className="relative bg-white py-24 dark:bg-slate-950">
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="About Me"
          subtitle="저에 대해 더 알아보세요"
        />

        <div
          className={`grid items-center gap-12 transition-all duration-700 ease-out md:grid-cols-5 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* 좌측: 모노그램 + 장식 */}
          <div className="flex items-center justify-center md:col-span-2">
            <div className="relative">
              {/* 배경 장식 */}
              <div className="absolute -inset-4 rotate-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-violet-500/10 dark:from-blue-500/5 dark:to-violet-500/5" />
              <div className="relative flex h-56 w-56 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-2xl shadow-blue-500/20 md:h-64 md:w-64">
                <span className="text-7xl font-black text-white/90 md:text-8xl">
                  {profile.name.charAt(0)}
                </span>
              </div>
            </div>
          </div>

          {/* 우측: 텍스트 */}
          <div className="md:col-span-3">
            <h3 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
              {profile.name}
              <span className="ml-2 text-lg font-normal text-slate-500 dark:text-slate-400">
                / {profile.title}
              </span>
            </h3>
            <p className="mb-8 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {profile.bio}
            </p>

            {/* 통계 카드 */}
            <div className="grid grid-cols-3 gap-4">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/30"
                >
                  <CountUp
                    target={stat.value}
                    suffix={stat.suffix}
                    isVisible={isVisible}
                  />
                  <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 카운트업 애니메이션
type CountUpProps = {
  target: number;
  suffix: string;
  isVisible: boolean;
};

const CountUp = ({ target, suffix, isVisible }: CountUpProps) => {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const duration = 1500;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = duration / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, interval);
  }, [target]);

  useEffect(() => {
    if (isVisible) animate();
  }, [isVisible, animate]);

  return (
    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 md:text-3xl">
      {count}
      <span className="text-violet-500">{suffix}</span>
    </span>
  );
};
