import { ArrowUpRight, Award, Code2, Flame, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { CodingStats, SocialLinks } from "@/types/portfolio";

export function DSASection({
  stats,
  socials,
}: {
  stats: CodingStats;
  socials: SocialLinks;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* LeetCode */}
      <a
        href={socials.leetcode}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-amber-500" />
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">
              LeetCode
            </span>
          </div>
          <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <p className="mt-3 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          {stats.leetcode.solved}{" "}
          <span className="text-sm font-normal text-zinc-500">solved</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
          <span className="text-emerald-500">Easy {stats.leetcode.easy}</span>
          <span className="text-amber-500">Med {stats.leetcode.medium}</span>
          <span className="text-rose-500">Hard {stats.leetcode.hard}</span>
        </div>
      </a>

      {/* Codeforces */}
      <a
        href={socials.codeforces}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-amber-500" />
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">
              Codeforces
            </span>
          </div>
          <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <p className="mt-3 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          {stats.codeforces.rating}{" "}
          <span className="text-sm font-normal capitalize text-zinc-500">
            ({stats.codeforces.rank})
          </span>
        </p>
        <p className="mt-3 font-mono text-xs text-zinc-500">
          Max Rating: {stats.codeforces.maxRating} · @{stats.codeforces.handle}
        </p>
      </a>

      {/* CodeChef */}
      <a
        href={socials.codechef}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-emerald-500" />
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">
              CodeChef
            </span>
          </div>
          <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <p className="mt-3 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          {stats.codechef.rating}{" "}
          <Badge variant="emerald" className="ml-1 align-middle">
            {stats.codechef.stars}
          </Badge>
        </p>
        <p className="mt-3 font-mono text-xs text-zinc-500">
          Handle: @{stats.codechef.handle}
        </p>
      </a>

      {/* GitHub */}
      <a
        href={socials.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="h-4 w-4 text-rose-500" />
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">
              GitHub
            </span>
          </div>
          <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <p className="mt-3 text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
          {stats.github.repos}{" "}
          <span className="text-sm font-normal text-zinc-500">
            public repos
          </span>
        </p>
        <p className="mt-3 font-mono text-xs text-zinc-500">
          {stats.github.stars} stars · {stats.github.followers} followers
        </p>
      </a>
    </div>
  );
}
