import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";

export interface SectionHeadingProps {
  pillText?: string;
  title: string;
  gradientText?: string;
  titleSuffix?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  pillText,
  title,
  gradientText,
  titleSuffix,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col space-y-3 mb-12 sm:mb-16",
        isCenter ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {pillText && (
        <Badge variant="indigo" size="md" className="mb-1 uppercase tracking-widest text-[11px]">
          {pillText}
        </Badge>
      )}

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
        {title}{" "}
        {gradientText && (
          <span className="bg-gradient-to-r from-indigo-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
            {gradientText}
          </span>
        )}{" "}
        {titleSuffix}
      </h2>

      {description && (
        <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
