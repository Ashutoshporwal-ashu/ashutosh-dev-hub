import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Layers, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/layout/PageTransition";
import { getProjectBySlug } from "@/services/portfolioService";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <PageTransition>
      <article className="space-y-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Projects
        </Link>

        <header className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>
            )}
          </div>
        </header>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 dark:border-zinc-800">
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            priority
            unoptimized={project.imageUrl.startsWith("/api/")}
            className="object-cover"
          />
        </div>

        {/* Tech Stack */}
        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-amber-500">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-500">
            <Layers className="h-4 w-4" />
            <span>System Architecture</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300">
            {project.architecture}
          </p>
        </section>

        {/* Features */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-500">
            <CheckCircle2 className="h-4 w-4" />
            <span>Key Features</span>
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.features.map((feat, i) => (
              <li
                key={i}
                className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300"
              >
                {feat}
              </li>
            ))}
          </ul>
        </section>

        {/* Engineering Challenges */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-500">
            <Wrench className="h-4 w-4" />
            <span>Challenges & Solutions</span>
          </h2>
          <div className="space-y-4">
            {project.challenges.map((ch, i) => (
              <div
                key={i}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Problem: {ch.problem}
                </p>
                <p className="mt-2 text-sm text-emerald-600 dark:text-emerald-400">
                  Solution: {ch.solution}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
