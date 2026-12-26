import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatDate } from "@/lib/utils";
import { getBlogs } from "@/services/portfolioService";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical articles on Next.js performance, distributed systems, and competitive programming.",
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getBlogs(false);

  return (
    <PageTransition>
      <div className="space-y-8">
        <SectionHeading
          eyebrow="Blog"
          title="Technical Articles & Notes"
          description="Lessons from building full-stack systems, optimizing frontend performance, and solving algorithmic problems."
        />

        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-amber-500/40 dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <div className="font-mono text-xs text-zinc-400">
                <span>{formatDate(post.publishedAt)}</span>
              </div>
              <h2 className="mt-2 text-xl font-semibold text-zinc-900 transition-colors group-hover:text-amber-500 dark:text-zinc-50">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {post.excerpt}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
