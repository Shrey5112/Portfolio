"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Code2, Compass, Cpu, Sparkles, UserCheck } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="About Me"
          title="Engineering with"
          gradientText="Craft & Intention"
          description="Bridging the gap between intuitive design aesthetics and resilient, high-throughput distributed system architecture."
        />

        {/* Top Grid: Bio narrative & Profile Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7 space-y-6 text-slate-600 dark:text-slate-300 leading-relaxed text-base sm:text-lg">
            {profileData.bio.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Philosophy & Approach Highlights */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08]">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold mb-2">
                  <Compass className="w-4 h-4" />
                  <span className="text-sm">Problem-Solving Approach</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {profileData.approach}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08]">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold mb-2">
                  <Cpu className="w-4 h-4" />
                  <span className="text-sm">Engineering Philosophy</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {profileData.philosophy}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Visual Card */}
          <div className="lg:col-span-5">
            <Card className="p-6 sm:p-7 relative overflow-hidden" glow>
              {/* Background gradient decorative element */}
              <div className="absolute -top-16 -right-16 w-56 h-56 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

              {/* Developer Portrait Image Showcase */}
              <div className="relative mb-6 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-white/10 group bg-slate-100 dark:bg-white/5 shadow-xl shadow-indigo-500/5">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={profileData.avatarUrl}
                    alt={profileData.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    priority
                  />
                  {/* Subtle dark-bottom gradient overlay for readability of chips */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                  {/* Top-Right: Available badge with glass backdrop */}
                  <div className="absolute top-3 right-3">
                    <Badge
                      variant="emerald"
                      size="sm"
                      dot
                      className="backdrop-blur-md bg-emerald-950/70 border-emerald-500/30 text-white font-medium shadow-md"
                    >
                      Available for Work
                    </Badge>
                  </div>

                  {/* Bottom info pill */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-medium border border-white/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                      PDEU &apos;25 · ICT
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-medium border border-white/15">
                      {profileData.location.split("·")[0].trim()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Identity Header */}
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {profileData.name}
                  </h3>
                  <Badge variant="emerald" size="sm">
                    Technostacks Infotech
                  </Badge>
                </div>
                <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">
                  {profileData.role} · Ahmedabad, Gujarat
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Current Role</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">Software Developer</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Company Timeline</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">Trainee (Jul&apos;25) &rarr; Software Developer (Oct&apos;25 &ndash; Present)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Core Platforms</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">Community App · Techno CRM · Bajel</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">GitHub Profile</span>
                  <a
                    href="https://github.com/Shrey5112"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline text-xs flex items-center gap-1"
                  >
                    @Shrey5112 &rarr;
                  </a>
                </div>
              </div>

              <div className="mt-5 p-3.5 rounded-xl bg-indigo-500/5 dark:bg-white/[0.03] border border-indigo-500/20 text-xs text-indigo-700 dark:text-indigo-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 flex-shrink-0 text-indigo-500" />
                <span>Passionate about building software that delivers genuine measurable impact.</span>
              </div>
            </Card>
          </div>
        </div>

        {/* 4 Statistics Cards from Data */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {profileData.stats.map((stat, idx) => {
            const isLongValue = stat.value.length > 6;
            return (
              <Card
                key={idx}
                className="p-4 sm:p-6 text-center flex flex-col items-center overflow-hidden"
                hoverEffect
              >
                <div className="w-full min-h-[2.5rem] sm:min-h-[2.875rem] lg:min-h-[3.75rem] flex items-center justify-center mb-1">
                  <p
                    className={cn(
                      "font-extrabold leading-tight bg-gradient-to-r from-indigo-500 via-blue-500 to-violet-500 bg-clip-text text-transparent max-w-full",
                      isLongValue
                        ? "text-base sm:text-2xl lg:text-xl xl:text-2xl tracking-tight break-words"
                        : "text-3xl sm:text-4xl lg:text-5xl"
                    )}
                  >
                    {stat.value}
                  </p>
                </div>
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  {stat.label}
                </p>
                {stat.sublabel && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {stat.sublabel}
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
