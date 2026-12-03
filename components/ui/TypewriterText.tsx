"use client";

import React, { useState, useEffect, useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TypewriterTextProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
  cursorClassName?: string;
}

export function TypewriterText({
  words,
  typingSpeed = 75,
  deletingSpeed = 40,
  pauseDuration = 2200,
  className,
  cursorClassName,
}: TypewriterTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Find the longest word to reserve layout space and eliminate layout shift (CLS)
  const longestWord = useMemo(() => {
    return words.reduce(
      (longest, current) => (current.length > longest.length ? current : longest),
      words[0] || ""
    );
  }, [words]);

  useEffect(() => {
    if (shouldReduceMotion || words.length === 0) {
      setDisplayText(words[0] || "");
      return;
    }

    const currentTarget = words[wordIndex];

    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayText.length < currentTarget.length) {
        // Typing next character
        timer = setTimeout(() => {
          setDisplayText(currentTarget.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing word, pause before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      if (displayText.length > 0) {
        // Deleting previous character
        timer = setTimeout(() => {
          setDisplayText(currentTarget.slice(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        // Finished deleting, move to next word
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [
    displayText,
    isDeleting,
    wordIndex,
    words,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    shouldReduceMotion,
  ]);

  if (shouldReduceMotion) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span className={cn("inline-grid grid-cols-1", className)}>
      {/* Screen reader announcement of current full phrase */}
      <span className="sr-only">{words[wordIndex]}</span>

      {/* Invisible layout anchor to reserve vertical and horizontal space without layout shift */}
      <span
        className="invisible select-none pointer-events-none opacity-0 col-start-1 row-start-1 whitespace-pre-wrap"
        aria-hidden="true"
      >
        {longestWord}
        <span className="inline-block ml-1 w-[3px] h-[0.85em]" />
      </span>

      {/* Visible typing character stream with cursor directly following text inline */}
      <span
        className="col-start-1 row-start-1 whitespace-pre-wrap text-left"
        aria-hidden="true"
      >
        <span>{displayText}</span>
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className={cn(
            "inline-block ml-1 w-[3px] h-[0.85em] align-baseline translate-y-[0.08em] rounded-full bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.9)]",
            cursorClassName
          )}
          aria-hidden="true"
        />
      </span>
    </span>
  );
}
