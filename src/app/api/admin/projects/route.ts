import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  deleteProject,
  getProjects,
  upsertProject,
} from "@/services/portfolioService";
import type { Project } from "@/types/portfolio";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ projects: await getProjects(true) });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json()) as Omit<Project, "id" | "slug"> & {
    id?: string;
    slug?: string;
  };
  if (!body.title?.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }
  const saved = await upsertProject({
    ...body,
    imageUrl: body.imageUrl || "/images/project-1.svg",
    techStack: Array.isArray(body.techStack) ? body.techStack : [],
    features: Array.isArray(body.features) ? body.features : [],
    challenges: Array.isArray(body.challenges) ? body.challenges : [],
    published: body.published ?? true,
  });
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${saved.slug}`);
  return NextResponse.json({ project: saved }, { status: 201 });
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
  const ok = await deleteProject(id);
  revalidatePath("/");
  revalidatePath("/projects");
  return NextResponse.json({ ok });
}
