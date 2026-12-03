import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Layers,
  Cpu,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";
import { projectsData } from "@/data/projects";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found — Shrey Shah",
    };
  }

  return {
    title: `${project.title} — Case Study | Shrey Shah`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Shrey Shah Portfolio`,
      description: project.description,
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projectsData[projectIndex];
  const prevProject =
    projectIndex > 0 ? projectsData[projectIndex - 1] : projectsData[projectsData.length - 1];
  const nextProject =
    projectIndex < projectsData.length - 1 ? projectsData[projectIndex + 1] : projectsData[0];

  return (
    <main className="min-h-screen bg-white dark:bg-[#08090B] text-slate-900 dark:text-slate-100">
      {/* Project Hero Header */}
      <ProjectHero project={project} />

      {/* Main Case Study Body */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
        {/* Project Preview Showcase Image */}
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl bg-slate-100 dark:bg-slate-900">
          <Image
            src={project.image}
            alt={`Detailed preview of ${project.title}`}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Problem vs. Solution Split Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* The Problem */}
          <Card className="p-6 sm:p-8 border-rose-500/20 dark:border-rose-500/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                The Problem
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {project.problem || "Existing workflows suffered from latency bottlenecks and complex manual coordination."}
            </p>
          </Card>

          {/* The Solution */}
          <Card className="p-6 sm:p-8 border-emerald-500/20 dark:border-emerald-500/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                The Solution
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              {project.solution || "Engineered an end-to-end modern architecture delivering speed, resilience, and maintainability."}
            </p>
          </Card>
        </div>

        {/* System Architecture */}
        {project.architecture && project.architecture.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  System Architecture
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Technical blueprint and architectural choices behind the implementation
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.architecture.map((arch, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] flex items-start gap-3"
                >
                  <Cpu className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-1" />
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {arch}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
              <span>Key Features &amp; Capabilities</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Challenges & Solutions */}
        {project.challenges && project.challenges.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Engineering Challenges
            </h2>

            <div className="space-y-3">
              {project.challenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] flex items-start gap-3.5"
                >
                  <ShieldCheck className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {challenge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Measurable Outcomes */}
        {project.outcomes && project.outcomes.length > 0 && (
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-blue-500/10 to-violet-500/10 border border-indigo-500/20 space-y-4">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              <h2 className="text-xl">Measurable Business &amp; Engineering Outcomes</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {project.outcomes.map((outcome, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/70 dark:bg-[#101216]/80 border border-slate-200/80 dark:border-white/10"
                >
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 block mb-1">
                    Metric #{idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next / Previous Project Pagination */}
        <div className="pt-12 border-t border-slate-200 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-indigo-500 w-full sm:w-auto transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-indigo-500" />
            <div className="text-left">
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Previous Project
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {prevProject.title}
              </span>
            </div>
          </Link>

          <Button href="/#projects" variant="outline" size="md">
            All Projects
          </Button>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-indigo-500 w-full sm:w-auto text-right justify-end transition-colors"
          >
            <div>
              <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Next Project
              </span>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {nextProject.title}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-indigo-500" />
          </Link>
        </div>
      </div>
    </main>
  );
}
