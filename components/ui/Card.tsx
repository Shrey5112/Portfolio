"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  glow?: boolean;
}

export function Card({
  className,
  children,
  hoverEffect = true,
  glow = false,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border transition-all duration-300",
        // Light mode
        "bg-white/90 border-slate-200/80 shadow-sm text-slate-900 backdrop-blur-md",
        // Dark mode
        "dark:bg-[#101216]/90 dark:border-white/[0.08] dark:text-slate-100 dark:shadow-none",
        // Hover effects
        hoverEffect &&
          "hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/5 hover:border-slate-300 dark:hover:border-white/20",
        // Glow accent
        glow &&
          "before:absolute before:-inset-[1px] before:rounded-2xl before:bg-gradient-to-r before:from-indigo-500/20 before:via-blue-500/10 before:to-violet-500/20 before:-z-10 before:blur-sm",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
