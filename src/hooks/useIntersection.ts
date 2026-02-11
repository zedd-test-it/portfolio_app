"use client";

import { useEffect, useRef, useState } from "react";

type UseIntersectionOptions = {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
};

export const useIntersection = (options: UseIntersectionOptions = {}) => {
  const { threshold = 0.15, rootMargin = "0px", once = true } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
};
