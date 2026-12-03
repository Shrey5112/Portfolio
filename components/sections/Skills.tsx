"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Code,
  Server,
  Database,
  Cloud,
  CheckCircle2,
  Check,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categoryIcons: Record<string, React.ReactNode> = {
    frontend: <Code className="w-5 h-5 text-indigo-500" />,
    backend: <Server className="w-5 h-5 text-blue-500" />,
    database: <Database className="w-5 h-5 text-emerald-500" />,
    devops: <Cloud className="w-5 h-5 text-violet-500" />,
  };

  const displayedCategories =
    selectedCategory === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-28 relative overflow-hidden bg-slate-50/50 dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Technical Proficiency"
          title="Skills &"
          gradientText="Modern Tooling"
          description="A curated toolkit built around performant web development, resilient systems engineering, and automated cloud workflows."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
              selectedCategory === "all"
                ? "bg-gradient-to-r from-indigo-500 via-blue-600 to-violet-600 text-white font-semibold shadow-md shadow-indigo-500/20"
                : "bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            )}
          >
            All Disciplines
          </button>

          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                selectedCategory === cat.id
                  ? "bg-gradient-to-r from-indigo-500 via-blue-600 to-violet-600 text-white font-semibold shadow-md shadow-indigo-500/20"
                  : "bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              {cat.title.replace(" Development", "").replace(" & Storage", "").replace(", Cloud & Tools", "")}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {displayedCategories.map((category) => (
            <Card key={category.id} className="p-6 sm:p-8 flex flex-col justify-between" hoverEffect>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                    {categoryIcons[category.id] || <Code className="w-5 h-5 text-indigo-500" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skill Badges & Proficiency */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-slate-200/80 dark:border-white/[0.08]">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group p-3 rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06] hover:border-indigo-500/40 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {skill.name}
                        </span>
                        {skill.proficiency && (
                          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            {skill.proficiency}%
                          </span>
                        )}
                      </div>

                      {/* Mini proficiency bar */}
                      {skill.proficiency && (
                        <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-500 group-hover:brightness-125"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
