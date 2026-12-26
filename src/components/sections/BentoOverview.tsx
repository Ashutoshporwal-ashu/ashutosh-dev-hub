import { Activity, ArrowUpRight, BookOpen, Code2, GitCommitHorizontal } from "lucide-react";
import Link from "next/link";
import type { CodingStats, Profile } from "@/types/portfolio";

export function BentoOverview({
  profile,
  stats,
}: {
  profile: Profile;
  stats: CodingStats;
}) {
  return (
    <section className="grid items-start gap-4 pb-16 md:grid-cols-3">
      {/* Currently Learning */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors duration-200 hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <BookOpen className="h-3.5 w-3.5 text-amber-500" />
            Currently Learning
          </span>
        </div>
        <div className="mt-4 space-y-3.5">
          {profile.currentlyLearning.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {item.name}
                </span>
                <span className="font-mono text-zinc-500">{item.progress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className="h-full rounded-full bg-amber-500"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* GitHub Activity Graph */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors duration-200 hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <GitCommitHorizontal className="h-3.5 w-3.5 text-emerald-500" />
            GitHub Activity
          </span>
          <span className="font-mono text-[11px] text-zinc-400">
            @{stats.github.username}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-14 gap-1">
          {stats.github.contributions.map((val, idx) => {
            const levelClass =
              val === 0
                ? "bg-zinc-100 dark:bg-zinc-800/80"
                : val <= 2
                  ? "bg-emerald-500/30"
                  : val <= 5
                    ? "bg-emerald-500/65"
                    : "bg-emerald-500";
            return (
              <span
                key={idx}
                title={`${val} contributions`}
                className={`aspect-square rounded-[3px] ${levelClass}`}
              />
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <span>{stats.github.repos} repos</span>
          <span>{stats.github.stars} stars</span>
          <span>{stats.github.followers} followers</span>
        </div>
      </div>

      {/* DSA Snapshot */}
      <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition-colors duration-200 hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50">
        <div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Code2 className="h-3.5 w-3.5 text-amber-500" />
              DSA & Coding
            </span>
            <Activity className="h-3.5 w-3.5 text-emerald-500" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={profile.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-100 bg-zinc-50 p-3 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-950/60"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] text-zinc-500">LeetCode</p>
                <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-500" />
              </div>
              <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {stats.leetcode.solved}
              </p>
              <p className="text-[11px] text-zinc-500">Solved</p>
            </a>

            <a
              href={profile.socials.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-100 bg-zinc-50 p-3 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-950/60"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] text-zinc-500">Codeforces</p>
                <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-500" />
              </div>
              <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {stats.codeforces.rating}
              </p>
              <p className="text-[11px] capitalize text-zinc-500">
                {stats.codeforces.rank}
              </p>
            </a>

            <a
              href={profile.socials.codechef}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-100 bg-zinc-50 p-3 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-950/60"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] text-zinc-500">CodeChef</p>
                <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-500" />
              </div>
              <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {stats.codechef.rating}
              </p>
              <p className="text-[11px] text-zinc-500">{stats.codechef.stars}</p>
            </a>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-zinc-100 bg-zinc-50 p-3 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-950/60"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] text-zinc-500">GitHub</p>
                <ArrowUpRight className="h-3 w-3 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-500" />
              </div>
              <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {stats.github.repos}
              </p>
              <p className="text-[11px] text-zinc-500">Public Repos</p>
            </a>
          </div>
        </div>

        <Link
          href="/about#dsa"
          className="mt-4 inline-flex items-center justify-between rounded-xl border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-amber-500/40 hover:text-amber-500 dark:border-zinc-800 dark:text-zinc-300"
        >
          <span>Full DSA & Coding Profiles</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  );
}
