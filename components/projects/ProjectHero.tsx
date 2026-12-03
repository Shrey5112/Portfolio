import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ChevronRight } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <div className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 border-b border-slate-200/80 dark:border-white/[0.08] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb navigation */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-indigo-500 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/#projects" className="hover:text-indigo-500 transition-colors">
            Projects
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 dark:text-slate-200 font-medium truncate">
            {project.title}
          </span>
        </nav>

        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to all projects</span>
        </Link>

        {/* Category & Featured Badge */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <Badge variant="indigo" size="md">
            {project.category}
          </Badge>
          {project.featured && (
            <Badge variant="violet" size="md" dot>
              Featured Case Study
            </Badge>
          )}
        </div>

        {/* Project Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
          {project.title}
        </h1>

        {/* Short summary */}
        <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed mb-8">
          {project.description}
        </p>

        {/* Technologies list */}
        <div className="flex flex-wrap gap-2 mb-10">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          {project.live && (
            <Button
              href={project.live}
              isExternal
              variant="primary"
              size="lg"
              rightIcon={<ExternalLink className="w-4 h-4" />}
            >
              Live Demo
            </Button>
          )}

          {project.github && (
            <Button
              href={project.github}
              isExternal
              variant="secondary"
              size="lg"
              leftIcon={<Github className="w-4 h-4" />}
            >
              View GitHub
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
