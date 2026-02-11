"use client";

import { useCallback, useEffect, useState } from "react";

type TypingEffectProps = {
  texts: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
};

export const TypingEffect = ({
  texts,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 2000,
}: TypingEffectProps) => {
  const [displayText, setDisplayText] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const animate = useCallback(() => {
    const currentFullText = texts[textIndex];

    if (!isDeleting) {
      // 타이핑 중
      if (displayText.length < currentFullText.length) {
        return setTimeout(() => {
          setDisplayText(currentFullText.slice(0, displayText.length + 1));
        }, typingSpeed);
      }
      // 타이핑 완료 → 잠시 대기 후 삭제 시작
      return setTimeout(() => setIsDeleting(true), pauseDuration);
    }

    // 삭제 중
    if (displayText.length > 0) {
      return setTimeout(() => {
        setDisplayText(currentFullText.slice(0, displayText.length - 1));
      }, deletingSpeed);
    }

    // 삭제 완료 → 다음 텍스트로
    setIsDeleting(false);
    setTextIndex((prev) => (prev + 1) % texts.length);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseDuration]);

  useEffect(() => {
    const timer = animate();
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [animate]);

  return (
    <span className="inline-flex items-center">
      <span>{displayText}</span>
      <span className="ml-0.5 inline-block h-8 w-[3px] animate-blink bg-blue-500 dark:bg-blue-400 md:h-10" />
    </span>
  );
};
