import { ArrowUpRight, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/types/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50">
      <Link
        href={`/projects/${project.slug}`}
        className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 bg-zinc-950 dark:border-zinc-800"
      >
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          unoptimized={project.imageUrl.startsWith("/api/")}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="accent">{project.category}</Badge>
            <span className="font-mono text-xs text-zinc-400">
              {project.year}
            </span>
          </div>

          <Link href={`/projects/${project.slug}`} className="block">
            <h3 className="text-lg font-semibold tracking-tight text-zinc-900 transition-colors group-hover:text-amber-500 dark:text-zinc-50">
              {project.title}
            </h3>
          </Link>

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.summary}
          </p>

          {project.metrics && (
            <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
              {project.metrics}
            </p>
          )}
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-zinc-100 pt-3 dark:border-zinc-800">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-zinc-900 transition-colors hover:text-amber-500 dark:text-zinc-100"
            >
              Read Case Study
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <div className="flex items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} Live Demo`}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700"
                >
                  Live
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
