"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  FileDown,
  CheckCircle2,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { TypewriterText } from "@/components/ui/TypewriterText";

const ROTATING_PHRASES = [
  "building scalable digital experiences.",
  "crafting high-performance web apps.",
  "architecting robust backend APIs.",
  "engineering intuitive user interfaces.",
  "delivering resilient cloud systems.",
];

export function Hero() {
  const [activeTab, setActiveTab] = useState<"build" | "status" | "profile">("build");

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Eyebrow badge with Avatar */}
            <div className="flex items-center gap-3">
              <div className="relative group flex-shrink-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden ring-2 ring-indigo-500/30 dark:ring-indigo-400/50 shadow-md shadow-indigo-500/10 group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={profileData.avatarUrl}
                    alt={profileData.name}
                    width={44}
                    height={44}
                    className="w-full h-full object-cover object-top"
                    priority
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#08090B]" />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="indigo" size="md" className="uppercase tracking-widest text-[11px] font-semibold">
                  HELLO, I&apos;M SHREY
                </Badge>
                <Badge variant="emerald" size="sm" dot>
                  Available for Work
                </Badge>
              </div>
            </div>

            {/* Main Heading with Typewriter Effect */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Full Stack Developer{" "}
              <span className="block mt-1 bg-gradient-to-r from-indigo-500 via-blue-500 to-violet-500 bg-clip-text text-transparent min-h-[1.2em]">
                <TypewriterText
                  words={ROTATING_PHRASES}
                  typingSpeed={70}
                  deletingSpeed={35}
                  pauseDuration={2400}
                />
              </span>
            </h1>

            {/* Supporting Bio Text */}
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg lg:text-xl max-w-2xl leading-relaxed">
              I engineer high-performance web applications, intuitive user interfaces, and robust backend systems with modern technologies, clean code architecture, and end-to-end product focus.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                rightIcon={<ArrowDown className="w-4 h-4" />}
              >
                View My Work
              </Button>

              <Button
                href="/resume.pdf"
                isExternal
                variant="secondary"
                size="lg"
                leftIcon={<FileDown className="w-4 h-4 text-indigo-400" />}
              >
                Download Resume
              </Button>

              <Button
                href="#contact"
                variant="outline"
                size="lg"
                rightIcon={<ArrowUpRight className="w-4 h-4" />}
              >
                Let&apos;s Talk
              </Button>
            </div>

            {/* Quick Micro Stats */}
            <div className="pt-6 border-t border-slate-200/80 dark:border-white/[0.08] grid grid-cols-3 gap-6 w-full max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">3+</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">20+</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Projects Shipped</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">99.9%</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Uptime Mindset</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Developer Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Floating Tech Badges */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 sm:-left-6 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/90 dark:bg-[#151820]/90 border border-slate-200/80 dark:border-white/10 shadow-lg shadow-black/5 dark:shadow-black/40 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">React &amp; Next.js 15</span>
            </motion.div>

            <motion.div
              animate={{ y: [4, -4, 4] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-2 sm:-right-4 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/90 dark:bg-[#151820]/90 border border-slate-200/80 dark:border-white/10 shadow-lg shadow-black/5 dark:shadow-black/40 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">PostgreSQL &amp; Redis</span>
            </motion.div>

            {/* Developer Terminal Card */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/[0.12] bg-white/90 dark:bg-[#101216]/95 backdrop-blur-xl shadow-2xl shadow-indigo-500/5">
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-100/90 dark:bg-[#151820] border-b border-slate-200/80 dark:border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-2 text-xs font-mono text-slate-500 dark:text-slate-400">shrey-workspace: ~</span>
                </div>

                <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-white/5 rounded-lg p-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab("build")}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                      activeTab === "build"
                        ? "bg-white dark:bg-white/10 text-indigo-600 dark:text-indigo-400 shadow-sm"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
                    }`}
                  >
                    Build
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("status")}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                      activeTab === "status"
                        ? "bg-white dark:bg-white/10 text-indigo-600 dark:text-indigo-400 shadow-sm"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
                    }`}
                  >
                    Status
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("profile")}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                      activeTab === "profile"
                        ? "bg-white dark:bg-white/10 text-indigo-600 dark:text-indigo-400 shadow-sm"
                        : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
                    }`}
                  >
                    Profile
                  </button>
                </div>
              </div>

              {/* Terminal Body */}
              <div className="p-6 font-mono text-xs sm:text-sm space-y-4 min-h-[300px]">
                {activeTab === "build" ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                      <span className="text-emerald-500 font-bold">$</span>
                      <span>npm run build</span>
                    </div>

                    <div className="space-y-1.5 text-slate-600 dark:text-slate-400 pt-1">
                      <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>Compiled successfully in 420ms</span>
                      </p>
                      <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>TypeScript strict checks passed (0 errors)</span>
                      </p>
                      <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                        <span>Optimized production bundle generated</span>
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-200 dark:border-white/[0.08] space-y-1 text-slate-500 dark:text-slate-400">
                      <div className="flex justify-between">
                        <span>Route (app)</span>
                        <span>Size</span>
                      </div>
                      <div className="flex justify-between text-slate-700 dark:text-slate-300">
                        <span>○ / (home)</span>
                        <span className="text-emerald-500 font-semibold">12.4 kB</span>
                      </div>
                      <div className="flex justify-between text-slate-700 dark:text-slate-300">
                        <span>● /projects/[slug]</span>
                        <span className="text-emerald-500 font-semibold">8.6 kB</span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold">
                      <Sparkles className="w-4 h-4" />
                      <span>Ready for zero-downtime deployment.</span>
                    </div>
                  </div>
                ) : activeTab === "status" ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/[0.08]">
                      <span className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
                        SYSTEM ARCHITECTURE
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-500 text-xs font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Healthy
                      </span>
                    </div>

                    <div className="space-y-2 text-slate-700 dark:text-slate-300">
                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-100/70 dark:bg-white/5">
                        <span className="flex items-center gap-2">
                          <Layers className="w-3.5 h-3.5 text-indigo-500" />
                          <span>Frontend (Next.js 15)</span>
                        </span>
                        <span className="text-emerald-500 font-semibold text-xs">Online · 99.98%</span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-100/70 dark:bg-white/5">
                        <span className="flex items-center gap-2">
                          <Cpu className="w-3.5 h-3.5 text-blue-500" />
                          <span>Backend Services (Node.js)</span>
                        </span>
                        <span className="text-emerald-500 font-semibold text-xs">Online · 42ms P99</span>
                      </div>

                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-100/70 dark:bg-white/5">
                        <span className="flex items-center gap-2">
                          <Terminal className="w-3.5 h-3.5 text-violet-500" />
                          <span>Database &amp; Redis Cache</span>
                        </span>
                        <span className="text-emerald-500 font-semibold text-xs">Synchronized</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 font-sans">
                    <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-white/[0.08]">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden ring-2 ring-indigo-500/30 shrink-0">
                        <Image
                          src={profileData.avatarUrl}
                          alt={profileData.name}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-slate-900 dark:text-white text-sm truncate">
                            {profileData.name}
                          </p>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                            PDEU &apos;25
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {profileData.role} @ Technostacks Infotech
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-100/70 dark:bg-white/5">
                        <span className="text-slate-500 dark:text-slate-400">Current Role</span>
                        <span className="font-semibold text-indigo-600 dark:text-indigo-400">Jr. Software Developer</span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-100/70 dark:bg-white/5">
                        <span className="text-slate-500 dark:text-slate-400">Company Projects</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">Community App · CRM · Bajel</span>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-lg bg-slate-100/70 dark:bg-white/5">
                        <span className="text-slate-500 dark:text-slate-400">Status</span>
                        <span className="font-semibold text-emerald-500 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Technostacks Infotech, Ahmedabad
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-200 dark:border-white/[0.08]">
                      <Link
                        href="#about"
                        className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold"
                      >
                        Read full bio &rarr;
                      </Link>
                      <Link
                        href="#contact"
                        className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white"
                      >
                        Let&apos;s talk &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
