"use client";

import React, { useMemo } from "react";
import { Star, GitFork, BookOpen, Flame, ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { githubData } from "@/data/github";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function GithubActivity() {
  // Generate simulated contribution heatmap blocks (52 weeks x 7 days)
  const heatmapWeeks = useMemo(() => {
    // 24 weeks displayed for clean responsive presentation
    const weeksCount = 24;
    const daysPerWeek = 7;
    const weeks = [];

    // Seeded random-like pattern to keep consistent between renders
    const levels = [0, 1, 2, 3, 4];
    let seed = 42;

    for (let w = 0; w < weeksCount; w++) {
      const days = [];
      for (let d = 0; d < daysPerWeek; d++) {
        seed = (seed * 9301 + 49297) % 233280;
        const rnd = seed / 233280;
        let level = 0;
        if (rnd > 0.75) level = 4;
        else if (rnd > 0.55) level = 3;
        else if (rnd > 0.35) level = 2;
        else if (rnd > 0.15) level = 1;

        days.push(level);
      }
      weeks.push(days);
    }
    return weeks;
  }, []);

  const levelClasses: Record<number, string> = {
    0: "bg-slate-200/60 dark:bg-white/[0.04]",
    1: "bg-indigo-300 dark:bg-indigo-950/80",
    2: "bg-indigo-400 dark:bg-indigo-700/80",
    3: "bg-indigo-500 dark:bg-indigo-500",
    4: "bg-blue-500 dark:bg-blue-400",
  };

  return (
    <section id="github" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          pillText="Open Source & Activity"
          title="Developer"
          gradientText="GitHub Activity"
          description="Consistent coding cadence, open source contributions, and actively maintained software repositories."
        />

        {/* GitHub Stats Card */}
        <Card className="p-6 sm:p-8 lg:p-10 mb-12" glow>
          {/* Header row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-white/[0.08]">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <Github className="w-6 h-6 text-slate-900 dark:text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>@{githubData.username}</span>
                  <Badge variant="indigo" size="sm">
                    Verified
                  </Badge>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Full Stack Engineer · Open Source Contributor
                </p>
              </div>
            </div>

            <Button
              href={githubData.profileUrl}
              isExternal
              variant="outline"
              size="sm"
              rightIcon={<ExternalLink className="w-3.5 h-3.5" />}
            >
              View GitHub Profile
            </Button>
          </div>

          {/* Activity Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6">
            <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06]">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                <span>Total Repositories</span>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {githubData.totalRepos}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06]">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                <Star className="w-3.5 h-3.5 text-amber-500" />
                <span>Total Stars</span>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {githubData.totalStars}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06]">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                <Github className="w-3.5 h-3.5 text-blue-500" />
                <span>Commits (This Year)</span>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {githubData.totalCommitsThisYear.toLocaleString()}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-100/70 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/[0.06]">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-1">
                <Flame className="w-3.5 h-3.5 text-rose-500" />
                <span>Current Streak</span>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {githubData.longestStreakDays} days
              </p>
            </div>
          </div>

          {/* Contribution Heatmap visual */}
          <div className="pt-6 border-t border-slate-200/80 dark:border-white/[0.08]">
            <div className="flex items-center justify-between mb-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                1,248 contributions in the last year (Demo snapshot)
              </span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-200/60 dark:bg-white/[0.04]" />
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-300 dark:bg-indigo-950/80" />
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-400 dark:bg-indigo-700/80" />
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 dark:bg-indigo-500" />
                <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 dark:bg-blue-400" />
                <span>More</span>
              </div>
            </div>

            {/* Scrollable Heatmap grid */}
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-1.5 min-w-[500px]">
                {heatmapWeeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5 flex-1">
                    {week.map((level, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-full aspect-square rounded-[3px] transition-colors ${levelClasses[level]}`}
                        title={`Day activity level: ${level}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Pinned Repositories Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Featured Open Repositories
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              API-ready schema architecture
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {githubData.pinnedRepos.map((repo) => (
              <Card key={repo.name} className="p-6 flex flex-col justify-between" hoverEffect>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors inline-flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4 text-indigo-500" />
                      <span>{repo.name}</span>
                    </a>
                    <Badge variant="neutral" size="sm">
                      Public
                    </Badge>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                    {repo.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {repo.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-indigo-500/5 text-indigo-600 dark:text-indigo-300 border border-indigo-500/10"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-200/80 dark:border-white/[0.06]">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span>{repo.language}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500" />
                    <span>{repo.stars}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" />
                    <span>{repo.forks}</span>
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
