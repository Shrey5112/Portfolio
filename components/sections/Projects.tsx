"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ArrowRight, Sparkles } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { projectsData } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectFilter } from "@/components/projects/ProjectFilter";

const CATEGORIES = [
  "All",
  "Company (Technostacks)",
  "GitHub Projects",
  "Full Stack",
  "Frontend",
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const featuredProject = projectsData.find((p) => p.featured) || projectsData[0];

  const filteredProjects = projectsData.filter((project) => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Company (Technostacks)") {
      return project.category.includes("Technostacks");
    }
    if (activeCategory === "GitHub Projects") {
      return project.category.includes("GitHub");
    }
    if (activeCategory === "Full Stack") {
      return (
        project.technologies.some((t) =>
          ["PostgreSQL", "NestJS", "Node.js", "Express.js"].includes(t)
        ) &&
        project.technologies.some((t) =>
          ["React.js", "Next.js", "Vue.js"].includes(t)
        )
      );
    }
    if (activeCategory === "Frontend") {
      return project.technologies.some((t) =>
        ["React.js", "Next.js", "Vue.js", "Tailwind CSS"].includes(t)
      );
    }
    return project.category === activeCategory;
  });

  return (
    <section id="projects" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Selected Works"
          title="Featured Case Studies &"
          gradientText="Engineering Projects"
          description="Production-ready web applications, microservices, and interactive developer tools built with a focus on scale and precision."
        />

        {/* Featured Project Showcase Card */}
        {featuredProject && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                Flagship Project
              </span>
              <span className="w-12 h-px bg-indigo-500/40" />
            </div>

            <Card className="p-6 sm:p-8 lg:p-10 overflow-hidden" glow>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Visual Left/Top */}
                <div className="lg:col-span-7 relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-slate-200/80 dark:border-white/10 group">
                  <Image
                    src={featuredProject.image}
                    alt={`Showcase visual of ${featuredProject.title}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                </div>

                {/* Content Right/Bottom */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Badge variant="indigo" size="md">
                        {featuredProject.category}
                      </Badge>
                      <Badge variant="violet" size="sm" dot>
                        Featured
                      </Badge>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {featuredProject.title}
                    </h3>

                    <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                      {featuredProject.description}
                    </p>

                    {/* Key Outcome Highlight */}
                    {featuredProject.outcomes && featuredProject.outcomes.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs sm:text-sm text-indigo-700 dark:text-indigo-300 flex items-start gap-2.5">
                        <Sparkles className="w-4 h-4 flex-shrink-0 text-indigo-500 mt-0.5" />
                        <span>
                          <strong>Key Result:</strong> {featuredProject.outcomes[0]}
                        </span>
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {featuredProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                    <Button
                      href={`/projects/${featuredProject.slug}`}
                      variant="primary"
                      size="md"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                    >
                      Read Case Study
                    </Button>

                    {featuredProject.live && (
                      <Button
                        href={featuredProject.live}
                        isExternal
                        variant="secondary"
                        size="md"
                        rightIcon={<ExternalLink className="w-4 h-4" />}
                      >
                        Live Demo
                      </Button>
                    )}

                    {featuredProject.github && (
                      <Button
                        href={featuredProject.github}
                        isExternal
                        variant="ghost"
                        size="md"
                        leftIcon={<Github className="w-4 h-4" />}
                      >
                        Source
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Filter Navigation */}
        <ProjectFilter
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* Responsive Grid of Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 text-slate-500 dark:text-slate-400">
            No projects found in this category.
          </div>
        )}
      </div>
    </section>
  );
}
