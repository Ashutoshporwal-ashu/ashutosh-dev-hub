import { Badge } from "@/components/ui/Badge";
import type { ExperienceItem } from "@/types/portfolio";

export function ExperienceSection({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((exp) => (
        <article
          key={exp.id}
          className="rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-200 hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                {exp.role} ·{" "}
                <span className="text-amber-500">{exp.company}</span>
              </h3>
              <p className="mt-0.5 font-mono text-xs text-zinc-500">
                {exp.period} · {exp.location}
              </p>
            </div>
            <Badge variant="accent">{exp.type}</Badge>
          </div>

          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {exp.highlights.map((h, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {exp.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
              >
                {t}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
