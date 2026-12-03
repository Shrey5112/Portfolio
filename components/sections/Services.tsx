"use client";

import React from "react";
import { Layout, Server, Sparkles, Gauge, Check } from "lucide-react";
import { servicesData } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function Services() {
  const serviceIcons: Record<string, React.ReactNode> = {
    Layout: <Layout className="w-6 h-6 text-indigo-500" />,
    Server: <Server className="w-6 h-6 text-blue-500" />,
    Sparkles: <Sparkles className="w-6 h-6 text-violet-500" />,
    Gauge: <Gauge className="w-6 h-6 text-emerald-500" />,
  };

  return (
    <section id="services" className="py-20 sm:py-28 relative overflow-hidden bg-slate-50/50 dark:bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Engineering Offerings"
          title="What I Bring to"
          gradientText="Your Team"
          description="High-standard development capabilities tailored for ambitious product teams, scalable SaaS startups, and high-growth ventures."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {servicesData.map((service) => (
            <Card
              key={service.id}
              className="p-6 sm:p-8 flex flex-col justify-between"
              hoverEffect
            >
              <div>
                {/* Icon header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 shadow-sm">
                    {serviceIcons[service.icon] || <Layout className="w-6 h-6 text-indigo-500" />}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Deliverables list */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08] space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Core Deliverables
                  </p>
                  {service.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="w-4 h-4 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                      <span>{item}</span>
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
