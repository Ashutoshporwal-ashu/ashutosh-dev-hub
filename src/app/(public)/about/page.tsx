import type { Metadata } from "next";
import { TechStackExplorer } from "@/components/interactive/TechStackExplorer";
import { PageTransition } from "@/components/layout/PageTransition";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { DSASection } from "@/components/sections/DSASection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getExperience,
  getJourney,
  getProfile,
  getTechStack,
} from "@/services/portfolioService";
import { getCodingStats } from "@/services/statsService";

export const metadata: Metadata = {
  title: "About, Tech Stack & DSA",
  description:
    "My engineering journey, interactive tech stack explorer, work experience, and competitive programming profiles.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [profile, techStack, journey, experience, stats] = await Promise.all([
    getProfile(),
    getTechStack(),
    getJourney(),
    getExperience(),
    getCodingStats(),
  ]);

  return (
    <PageTransition>
      <div className="space-y-16">
        {/* About Me */}
        <section className="space-y-6">
          <SectionHeading
            eyebrow="About Me"
            title={profile.aboutIntro}
          />
          <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
            <div className="space-y-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
              {profile.aboutStory.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Core Interests
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <Badge key={interest} variant="accent">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack Explorer */}
        <ScrollReveal>
          <section id="tech-stack" className="space-y-6">
            <SectionHeading
              eyebrow="Tech Stack Explorer"
              title="Tools & Technologies"
              description="Filter by layer to inspect the languages, frameworks, databases, and developer tools I work with."
            />
            <TechStackExplorer items={techStack} />
          </section>
        </ScrollReveal>

        {/* DSA & Coding */}
        <ScrollReveal>
          <section id="dsa" className="space-y-6">
            <SectionHeading
              eyebrow="DSA & Competitive Programming"
              title="Problem Solving & Coding Profiles"
              description="Live and cached statistics across LeetCode, Codeforces, CodeChef, and GitHub."
            />
            <DSASection stats={stats} socials={profile.socials} />
          </section>
        </ScrollReveal>

        {/* Experience */}
        <ScrollReveal>
          <section id="experience" className="space-y-6">
            <SectionHeading
              eyebrow="Experience"
              title="Internships & Engineering Work"
            />
            <ExperienceSection items={experience} />
          </section>
        </ScrollReveal>

        {/* Journey Timeline */}
        <ScrollReveal>
          <section id="journey" className="space-y-6">
            <SectionHeading
              eyebrow="My Journey"
              title="Milestones & Learning Timeline"
            />
            <JourneyTimeline items={journey} />
          </section>
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
