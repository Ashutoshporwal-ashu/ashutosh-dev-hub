"use client";

import { m } from "framer-motion";
import { ArrowRight, FileDown, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EASE_SMOOTH } from "@/lib/motion";
import type { Profile } from "@/types/portfolio";

export function HeroSection({ profile }: { profile: Profile }) {
  return (
    <section className="grid items-center gap-8 pb-14 md:grid-cols-[1fr_auto] md:gap-12">
      <m.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_SMOOTH }}
        className="space-y-5"
      >
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            Hi, I&apos;m {profile.name}.
            <span className="mt-1 block text-zinc-500 dark:text-zinc-400">
              {profile.role}
            </span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
            {profile.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            View Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-amber-400/50 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            <FileDown className="h-4 w-4" />
            Resume
          </a>
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </m.div>

      <m.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE_SMOOTH }}
        className="mx-auto md:mx-0"
      >
        <div className="relative h-40 w-40 overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-sm sm:h-48 sm:w-48 dark:border-zinc-800 dark:bg-zinc-900">
          <Image
            src={profile.avatarUrl}
            alt={profile.name}
            fill
            priority
            unoptimized={profile.avatarUrl.startsWith("/api/")}
            className="object-cover"
          />
        </div>
      </m.div>
    </section>
  );
}
