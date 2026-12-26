import type { Metadata } from "next";
import { ProjectsFilter } from "@/components/interactive/ProjectsFilter";
import { PageTransition } from "@/components/layout/PageTransition";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjects } from "@/services/portfolioService";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack applications, systems tools, and interactive engineering case studies.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getProjects(false);

  return (
    <PageTransition>
      <div className="space-y-8">
        <SectionHeading
          eyebrow="Projects"
          title="Engineering Case Studies"
          description="Filter by domain or search by technology. Click any project for architecture details, key challenges, and live links."
        />
        <ProjectsFilter projects={projects} />
      </div>
    </PageTransition>
  );
}
