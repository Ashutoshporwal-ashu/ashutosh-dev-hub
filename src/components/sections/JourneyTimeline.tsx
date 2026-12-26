import type { JourneyItem } from "@/types/portfolio";

export function JourneyTimeline({ items }: { items: JourneyItem[] }) {
  return (
    <div className="relative space-y-6 border-l border-zinc-200 pl-6 dark:border-zinc-800">
      {items.map((item) => (
        <div key={item.id} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-amber-500 bg-zinc-50 dark:bg-zinc-950"
          />
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors duration-200 hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-amber-500">
                {item.year}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                {item.type}
              </span>
            </div>
            <h3 className="mt-1.5 text-base font-semibold text-zinc-900 dark:text-zinc-50">
              {item.title}
            </h3>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {item.subtitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
