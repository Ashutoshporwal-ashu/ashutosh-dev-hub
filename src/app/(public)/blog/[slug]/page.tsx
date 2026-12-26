import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/layout/PageTransition";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { getBlogBySlug } from "@/services/portfolioService";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function renderInlineCode(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) =>
    part.startsWith("`") && part.endsWith("`") ? (
      <code
        key={i}
        className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-amber-700 dark:bg-zinc-800 dark:text-amber-400"
      >
        {part.slice(1, -1)}
      </code>
    ) : (
      part
    )
  );
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();

  const blocks = post.content.split("\n\n");

  return (
    <PageTransition>
      <article className="mx-auto max-w-3xl space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Blog
        </Link>

        <header className="space-y-4 border-b border-zinc-200 pb-6 dark:border-zinc-800">
          <div className="font-mono text-xs text-zinc-500">
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            {post.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="accent">
                {tag}
              </Badge>
            ))}
          </div>
        </header>

        <div className="space-y-5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
          {blocks.map((block, idx) => {
            if (block.startsWith("## ")) {
              return (
                <h2
                  key={idx}
                  className="pt-4 text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
                >
                  {block.replace("## ", "")}
                </h2>
              );
            }
            if (block.match(/^\d+\.\s/m)) {
              const items = block.split("\n");
              return (
                <ol key={idx} className="list-decimal space-y-2 pl-5">
                  {items.map((item, j) => (
                    <li key={j}>{renderInlineCode(item.replace(/^\d+\.\s/, ""))}</li>
                  ))}
                </ol>
              );
            }
            return <p key={idx}>{renderInlineCode(block)}</p>;
          })}
        </div>
      </article>
    </PageTransition>
  );
}
