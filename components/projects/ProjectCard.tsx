"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { Project } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "group flex flex-col overflow-hidden h-full",
        featured ? "border-indigo-500/30 dark:border-indigo-500/30" : ""
      )}
      glow={featured}
    >
      {/* Project Image Container */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-200/60 dark:border-white/[0.06]">
        <Image
          src={project.image}
          alt={`Preview of ${project.title}`}
          fill
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <Badge
            variant={project.category.includes("Technostacks") ? "emerald" : "indigo"}
            size="sm"
          >
            {project.category}
          </Badge>

          {project.featured && (
            <Badge variant="violet" size="sm" dot>
              Featured
            </Badge>
          )}
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-2.5">
          <Link
            href={`/projects/${project.slug}`}
            className="group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
          >
            <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center justify-between">
              <span>{project.title}</span>
              <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-indigo-500" />
            </h3>
          </Link>

          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="text-[11px] font-medium px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Action Links */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
          <Button
            href={`/projects/${project.slug}`}
            variant="ghost"
            size="sm"
            className="text-xs -ml-2 text-indigo-600 dark:text-indigo-400 font-semibold"
          >
            Case Study
          </Button>

          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                aria-label={`GitHub source code for ${project.title}`}
                title="View Source on GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                aria-label={`Live demo for ${project.title}`}
                title="Live Application Demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
