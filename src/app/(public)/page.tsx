import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { BentoOverview } from "@/components/sections/BentoOverview";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate } from "@/lib/utils";
import {
  getBlogs,
  getExperience,
  getFeaturedProjects,
  getProfile,
} from "@/services/portfolioService";
import { getCodingStats } from "@/services/statsService";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [profile, featuredProjects, allExperience, allBlogs, stats] =
    await Promise.all([
      getProfile(),
      getFeaturedProjects(),
      getExperience(),
      getBlogs(),
      getCodingStats(),
    ]);
  const experience = allExperience.slice(0, 2);
  const blogs = allBlogs.slice(0, 2);

  return (
    <PageTransition>
      <HeroSection profile={profile} />
      <ScrollReveal>
        <BentoOverview profile={profile} stats={stats} />
      </ScrollReveal>

      {/* Featured Projects */}
      <ScrollReveal>
        <section className="space-y-6 pb-16">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Production-focused builds with architecture notes, performance benchmarks, and real engineering trade-offs."
            action={
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-amber-500 dark:text-zinc-400"
              >
                All projects <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Experience */}
      <ScrollReveal>
        <section className="space-y-6 pb-16">
          <SectionHeading
            eyebrow="Experience"
            title="Where I've Built"
            action={
              <Link
                href="/about#experience"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-amber-500 dark:text-zinc-400"
              >
                Full timeline <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <ExperienceSection items={experience} />
        </section>
      </ScrollReveal>

      {/* Latest Blogs */}
      <ScrollReveal>
        <section className="space-y-6 pb-16">
          <SectionHeading
            eyebrow="Writing"
            title="Recent Articles"
            action={
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-amber-500 dark:text-zinc-400"
              >
                All articles <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2">
            {blogs.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-colors duration-200 hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50"
              >
                <div className="font-mono text-xs text-zinc-400">
                  <span>{formatDate(post.publishedAt)}</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-zinc-900 transition-colors group-hover:text-amber-500 dark:text-zinc-50">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Contact CTA */}
      <ScrollReveal>
        <section className="rounded-3xl border border-zinc-200 bg-white p-8 text-center transition-colors duration-200 hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-amber-400/50">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-500">
            Let&apos;s Connect
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            Have a role or project in mind?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-600 dark:text-zinc-400">
            I&apos;m always open to discussing software engineering internships,
            full-time roles, and interesting technical problems.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              Send a Message
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-200"
            >
              Download Resume
            </a>
          </div>
        </section>
      </ScrollReveal>
    </PageTransition>
  );
}
