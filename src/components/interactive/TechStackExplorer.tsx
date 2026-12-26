"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import type { TechCategory, TechItem } from "@/types/portfolio";

const CATEGORIES: TechCategory[] = [
  "All",
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "Tools",
];

export function TechStackExplorer({ items }: { items: TechItem[] }) {
  const [selected, setSelected] = useState<TechCategory>("All");

  const filtered = useMemo(
    () =>
      selected === "All"
        ? items
        : items.filter((item) => item.category === selected),
    [items, selected]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              className={`rounded-xl border px-3 py-1.5 font-mono text-xs transition-colors ${
                active
                  ? "border-amber-500/40 bg-amber-500/10 font-medium text-amber-700 dark:text-amber-400"
                  : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:border-zinc-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-zinc-200 bg-white p-4 transition-colors duration-200 hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                {item.name}
              </h3>
              <Badge
                variant={
                  item.level === "Core"
                    ? "emerald"
                    : item.level === "Proficient"
                      ? "accent"
                      : "default"
                }
              >
                {item.level}
              </Badge>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.summary}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
