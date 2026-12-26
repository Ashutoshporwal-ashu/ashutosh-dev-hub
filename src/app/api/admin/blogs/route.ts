import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteBlog, getBlogs, upsertBlog } from "@/services/portfolioService";
import type { BlogPost } from "@/types/portfolio";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ blogs: await getBlogs(true) });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as Omit<BlogPost, "id" | "slug"> & {
    id?: string;
    slug?: string;
  };
  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }
  const saved = await upsertBlog({
    ...body,
    tags: Array.isArray(body.tags) ? body.tags : [],
    publishedAt: body.publishedAt || new Date().toISOString().slice(0, 10),
    readingTime: "",
    published: body.published ?? true,
  });
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${saved.slug}`);
  return NextResponse.json({ blog: saved }, { status: 201 });
}

export async function DELETE(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  const ok = await deleteBlog(id);
  revalidatePath("/");
  revalidatePath("/blog");
  return NextResponse.json({ ok });
}
