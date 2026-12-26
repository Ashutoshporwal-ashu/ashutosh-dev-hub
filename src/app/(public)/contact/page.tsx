import { Github, Linkedin, Mail } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/interactive/ContactForm";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProfile } from "@/services/portfolioService";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for software engineering roles, collaborations, or questions.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl space-y-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          description="Send a message directly using the form below, copy my email, or connect via GitHub and LinkedIn."
        />

        <ContactForm email={profile.socials.email} />

        <div className="flex flex-wrap gap-3">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.socials.email}`}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <Mail className="h-4 w-4" />
            Open Mail App
          </a>
        </div>
      </div>
    </PageTransition>
  );
}
