"use client";

import React from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { experienceData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Work History"
          title="Professional"
          gradientText="Experience"
          description="A track record of engineering scalable full-stack applications, driving performance enhancements, and shipping enterprise features."
        />

        {/* Timeline Container */}
        <div className="relative pt-6">
          {/* Vertical timeline center/side line */}
          <div className="absolute top-8 bottom-4 left-4 md:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-indigo-500 via-blue-500/40 to-transparent" />

          <div className="space-y-12">
            {experienceData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={`${item.company}-${item.position}`}
                  className="relative flex flex-col md:flex-row items-start md:items-center"
                >
                  {/* Center Dot Indicator */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10 w-8 h-8 rounded-full bg-white dark:bg-[#101216] border-2 border-indigo-500 flex items-center justify-center shadow-md shadow-indigo-500/20">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                  </div>

                  {/* Card wrapper with alternating left/right layout on desktop, stacked on mobile */}
                  <div
                    className={`w-full pl-12 md:pl-0 md:w-1/2 ${
                      isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto md:text-left"
                    }`}
                  >
                    <Card className="p-6 sm:p-8 text-left" hoverEffect>
                      {/* Duration & Location Badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <Badge variant="indigo" size="sm" className="font-mono">
                          <Calendar className="w-3 h-3 mr-1" />
                          {item.duration}
                        </Badge>
                        {item.current && (
                          <Badge variant="emerald" size="sm" dot>
                            Current Role
                          </Badge>
                        )}
                        <span className="inline-flex items-center text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="w-3 h-3 mr-1" />
                          {item.location}
                        </span>
                      </div>

                      {/* Position & Company */}
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {item.position}
                      </h3>
                      <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-3">
                        {item.company}
                      </p>

                      {/* Summary */}
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {item.description}
                      </p>

                      {/* Key Achievements Bullet Points */}
                      <div className="space-y-2 mb-6 pt-3 border-t border-slate-200/80 dark:border-white/[0.08]">
                        {item.achievements.map((achievement, aIdx) => (
                          <div key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                            <CheckCircle2 className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                            <span className="leading-snug">{achievement}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technologies Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-white/[0.08]">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
