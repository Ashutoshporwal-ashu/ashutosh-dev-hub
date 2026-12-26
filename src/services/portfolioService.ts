import fs from "node:fs";
import path from "node:path";
import { Binary } from "mongodb";
import {
  SEED_BLOGS,
  SEED_EXPERIENCE,
  SEED_JOURNEY,
  SEED_PROFILE,
  SEED_PROJECTS,
  SEED_TECH_STACK,
} from "@/data/seed";
import { getDb } from "@/lib/db";
import { readStore, writeStore } from "@/lib/storage";
import { slugify } from "@/lib/utils";
import type {
  BlogPost,
  ContactMessage,
  ExperienceItem,
  JourneyItem,
  PageViewRecord,
  Profile,
  Project,
  TechItem,
} from "@/types/portfolio";

export type AssetKind = "avatar" | "resume" | `project-${string}`;

export interface StoredAsset {
  kind: AssetKind;
  contentType: string;
  filename: string;
  data: Buffer;
  updatedAt: string;
}

const LOCAL_ASSETS_DIR = path.join(process.cwd(), "data", "assets");

async function safeDb() {
  try {
    return await getDb();
  } catch {
    return null;
  }
}

function stripMongoId<T extends object>(doc: T & { _id?: unknown }): T {
  const { _id: _, ...rest } = doc;
  return rest as T;
}

// ─── Profile ──────────────────────────────────────────────────────────────────

export async function getProfile(): Promise<Profile> {
  const db = await safeDb();
  if (!db) return readStore().profile;

  const col = db.collection<Profile & { _id: string }>("profile");
  const doc = await col.findOne({ _id: "main" });
  if (!doc) {
    await col.insertOne({ _id: "main", ...structuredClone(SEED_PROFILE) });
    return structuredClone(SEED_PROFILE);
  }
  return stripMongoId(doc);
}

export async function updateProfile(
  patch: Partial<Profile>
): Promise<Profile> {
  const current = await getProfile();
  const next: Profile = {
    ...current,
    ...patch,
    socials: {
      ...current.socials,
      ...(patch.socials ?? {}),
    },
  };

  const db = await safeDb();
  if (db) {
    await db
      .collection<Profile & { _id: string }>("profile")
      .updateOne({ _id: "main" }, { $set: next }, { upsert: true });
    return next;
  }

  const store = readStore();
  store.profile = next;
  writeStore(store);
  return next;
}

// ─── Tech Stack, Journey, Experience ──────────────────────────────────────────

export async function getTechStack(): Promise<TechItem[]> {
  const db = await safeDb();
  if (!db) return readStore().techStack;

  const col = db.collection<TechItem>("tech_stack");
  const docs = await col.find({}).toArray();
  if (docs.length === 0) {
    const seed = structuredClone(SEED_TECH_STACK);
    await col.insertMany(seed);
    return seed;
  }
  return docs.map(stripMongoId);
}

export async function upsertTechItem(
  input: Omit<TechItem, "id"> & { id?: string }
): Promise<TechItem> {
  const item: TechItem = {
    ...input,
    id: input.id?.trim() || slugify(input.name) || `tech-${Date.now()}`,
  };

  const db = await safeDb();
  if (db) {
    await db
      .collection<TechItem>("tech_stack")
      .updateOne({ id: item.id }, { $set: item }, { upsert: true });
    return item;
  }

  const store = readStore();
  const idx = store.techStack.findIndex((t) => t.id === item.id);
  if (idx !== -1) store.techStack[idx] = item;
  else store.techStack.push(item);
  writeStore(store);
  return item;
}

export async function deleteTechItem(id: string): Promise<boolean> {
  const db = await safeDb();
  if (db) {
    const res = await db.collection<TechItem>("tech_stack").deleteOne({ id });
    return res.deletedCount > 0;
  }

  const store = readStore();
  const next = store.techStack.filter((t) => t.id !== id);
  if (next.length === store.techStack.length) return false;
  store.techStack = next;
  writeStore(store);
  return true;
}

export async function getJourney(): Promise<JourneyItem[]> {
  const db = await safeDb();
  if (!db) return readStore().journey;

  const col = db.collection<JourneyItem>("journey");
  const docs = await col.find({}).toArray();
  if (docs.length === 0) {
    const seed = structuredClone(SEED_JOURNEY);
    await col.insertMany(seed);
    return seed;
  }
  return docs.map(stripMongoId);
}

export async function getExperience(): Promise<ExperienceItem[]> {
  const db = await safeDb();
  if (!db) return readStore().experience;

  const col = db.collection<ExperienceItem>("experience");
  const docs = await col.find({}).toArray();
  if (docs.length === 0) {
    const seed = structuredClone(SEED_EXPERIENCE);
    await col.insertMany(seed);
    return seed;
  }
  return docs.map(stripMongoId);
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export async function getProjects(
  includeUnpublished = false
): Promise<Project[]> {
  const db = await safeDb();
  if (!db) {
    const { projects } = readStore();
    return includeUnpublished ? projects : projects.filter((p) => p.published);
  }

  const col = db.collection<Project>("projects");
  const count = await col.countDocuments();
  if (count === 0) {
    const seed = structuredClone(SEED_PROJECTS);
    await col.insertMany(seed);
  }

  const filter = includeUnpublished ? {} : { published: true };
  const docs = await col.find(filter).sort({ year: -1, id: -1 }).toArray();
  return docs.map(stripMongoId);
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects(false);
  return projects.filter((p) => p.featured).slice(0, 3);
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | undefined> {
  const db = await safeDb();
  if (!db) {
    return readStore().projects.find((p) => p.slug === slug && p.published);
  }

  const doc = await db
    .collection<Project>("projects")
    .findOne({ slug, published: true });
  return doc ? stripMongoId(doc) : undefined;
}

export async function upsertProject(
  input: Omit<Project, "id" | "slug"> & { id?: string; slug?: string }
): Promise<Project> {
  const slug = input.slug?.trim() || slugify(input.title);
  const project: Project = {
    ...input,
    id: input.id?.trim() || `proj-${Date.now()}`,
    slug,
  };

  const db = await safeDb();
  if (db) {
    await db
      .collection<Project>("projects")
      .updateOne({ id: project.id }, { $set: project }, { upsert: true });
    return project;
  }

  const store = readStore();
  const idx = store.projects.findIndex((p) => p.id === project.id);
  if (idx !== -1) store.projects[idx] = project;
  else store.projects.unshift(project);
  writeStore(store);
  return project;
}

export async function deleteProject(id: string): Promise<boolean> {
  const db = await safeDb();
  if (db) {
    const res = await db.collection<Project>("projects").deleteOne({ id });
    return res.deletedCount > 0;
  }

  const store = readStore();
  const next = store.projects.filter((p) => p.id !== id);
  if (next.length === store.projects.length) return false;
  store.projects = next;
  writeStore(store);
  return true;
}

// ─── Blogs ────────────────────────────────────────────────────────────────────

export async function getBlogs(
  includeUnpublished = false
): Promise<BlogPost[]> {
  const db = await safeDb();
  if (!db) {
    const { blogs } = readStore();
    return includeUnpublished ? blogs : blogs.filter((b) => b.published);
  }

  const col = db.collection<BlogPost>("blogs");
  const count = await col.countDocuments();
  if (count === 0) {
    const seed = structuredClone(SEED_BLOGS);
    await col.insertMany(seed);
  }

  const filter = includeUnpublished ? {} : { published: true };
  const docs = await col.find(filter).sort({ publishedAt: -1 }).toArray();
  return docs.map(stripMongoId);
}

export async function getBlogBySlug(
  slug: string
): Promise<BlogPost | undefined> {
  const db = await safeDb();
  if (!db) {
    return readStore().blogs.find((b) => b.slug === slug && b.published);
  }

  const doc = await db
    .collection<BlogPost>("blogs")
    .findOne({ slug, published: true });
  return doc ? stripMongoId(doc) : undefined;
}

export async function upsertBlog(
  input: Omit<BlogPost, "id" | "slug"> & { id?: string; slug?: string }
): Promise<BlogPost> {
  const slug = input.slug?.trim() || slugify(input.title);
  const blog: BlogPost = {
    ...input,
    id: input.id?.trim() || `blog-${Date.now()}`,
    slug,
  };

  const db = await safeDb();
  if (db) {
    await db
      .collection<BlogPost>("blogs")
      .updateOne({ id: blog.id }, { $set: blog }, { upsert: true });
    return blog;
  }

  const store = readStore();
  const idx = store.blogs.findIndex((b) => b.id === blog.id);
  if (idx !== -1) store.blogs[idx] = blog;
  else store.blogs.unshift(blog);
  writeStore(store);
  return blog;
}

export async function deleteBlog(id: string): Promise<boolean> {
  const db = await safeDb();
  if (db) {
    const res = await db.collection<BlogPost>("blogs").deleteOne({ id });
    return res.deletedCount > 0;
  }

  const store = readStore();
  const next = store.blogs.filter((b) => b.id !== id);
  if (next.length === store.blogs.length) return false;
  store.blogs = next;
  writeStore(store);
  return true;
}

// ─── Messages ─────────────────────────────────────────────────────────────────

export async function getMessages(): Promise<ContactMessage[]> {
  const db = await safeDb();
  if (!db) return readStore().messages;

  const docs = await db
    .collection<ContactMessage>("messages")
    .find({})
    .sort({ createdAt: -1 })
    .toArray();
  return docs.map(stripMongoId);
}

export async function addMessage(
  input: Pick<ContactMessage, "name" | "email" | "subject" | "message">
): Promise<ContactMessage> {
  const created: ContactMessage = {
    ...input,
    id: `msg-${Date.now()}`,
    createdAt: new Date().toISOString(),
    read: false,
  };

  const db = await safeDb();
  if (db) {
    await db.collection<ContactMessage>("messages").insertOne(created);
    return created;
  }

  const store = readStore();
  store.messages.unshift(created);
  writeStore(store);
  return created;
}

export async function markMessageRead(id: string, read = true): Promise<boolean> {
  const db = await safeDb();
  if (db) {
    const res = await db
      .collection<ContactMessage>("messages")
      .updateOne({ id }, { $set: { read } });
    return res.matchedCount > 0;
  }

  const store = readStore();
  const msg = store.messages.find((m) => m.id === id);
  if (!msg) return false;
  msg.read = read;
  writeStore(store);
  return true;
}

export async function deleteMessage(id: string): Promise<boolean> {
  const db = await safeDb();
  if (db) {
    const res = await db
      .collection<ContactMessage>("messages")
      .deleteOne({ id });
    return res.deletedCount > 0;
  }

  const store = readStore();
  const next = store.messages.filter((m) => m.id !== id);
  if (next.length === store.messages.length) return false;
  store.messages = next;
  writeStore(store);
  return true;
}

// ─── Analytics ────────────────────────────────────────────────────────────────

export async function getAnalytics(): Promise<PageViewRecord[]> {
  const db = await safeDb();
  if (!db) return readStore().analytics;

  const docs = await db
    .collection<PageViewRecord>("analytics")
    .find({})
    .sort({ count: -1 })
    .toArray();
  return docs.map(stripMongoId);
}

export async function recordPageView(pagePath: string): Promise<void> {
  const cleanPath = pagePath.split("?")[0] || "/";
  const now = new Date().toISOString();

  const db = await safeDb();
  if (db) {
    await db
      .collection<PageViewRecord>("analytics")
      .updateOne(
        { path: cleanPath },
        { $inc: { count: 1 }, $set: { lastVisitedAt: now } },
        { upsert: true }
      );
    return;
  }

  const store = readStore();
  const existing = store.analytics.find((a) => a.path === cleanPath);
  if (existing) {
    existing.count += 1;
    existing.lastVisitedAt = now;
  } else {
    store.analytics.push({ path: cleanPath, count: 1, lastVisitedAt: now });
  }
  writeStore(store);
}

// ─── Uploaded Assets (Profile Photo & Resume PDF) ─────────────────────────────

export async function saveAsset(
  kind: AssetKind,
  buffer: Buffer,
  contentType: string,
  filename: string
): Promise<string> {
  const updatedAt = new Date().toISOString();
  const db = await safeDb();

  if (db) {
    await db.collection("assets").updateOne(
      { _id: kind as unknown as never },
      {
        $set: {
          kind,
          contentType,
          filename,
          data: new Binary(buffer),
          updatedAt,
        },
      },
      { upsert: true }
    );
  } else {
    try {
      if (!fs.existsSync(LOCAL_ASSETS_DIR)) {
        fs.mkdirSync(LOCAL_ASSETS_DIR, { recursive: true });
      }
      fs.writeFileSync(path.join(LOCAL_ASSETS_DIR, `${kind}.bin`), buffer);
      fs.writeFileSync(
        path.join(LOCAL_ASSETS_DIR, `${kind}.meta.json`),
        JSON.stringify({ kind, contentType, filename, updatedAt })
      );
    } catch {
      // Ignore on read-only filesystem
    }
  }

  const publicUrl = `/api/assets/${kind}?v=${Date.now()}`;
  if (kind === "avatar") {
    await updateProfile({ avatarUrl: publicUrl });
  } else if (kind === "resume") {
    await updateProfile({ resumeUrl: publicUrl });
  }
  return publicUrl;
}

export async function getAsset(kind: AssetKind): Promise<StoredAsset | null> {
  const db = await safeDb();
  if (db) {
    const doc = await db.collection("assets").findOne({ _id: kind as unknown as never });
    if (doc && doc.data) {
      const buf =
        doc.data instanceof Binary
          ? Buffer.from(doc.data.buffer)
          : Buffer.from(doc.data as Uint8Array);
      return {
        kind,
        contentType: String(doc.contentType || "application/octet-stream"),
        filename: String(doc.filename || kind),
        data: buf,
        updatedAt: String(doc.updatedAt || ""),
      };
    }
    return null;
  }

  try {
    const binPath = path.join(LOCAL_ASSETS_DIR, `${kind}.bin`);
    const metaPath = path.join(LOCAL_ASSETS_DIR, `${kind}.meta.json`);
    if (fs.existsSync(binPath) && fs.existsSync(metaPath)) {
      const meta = JSON.parse(fs.readFileSync(metaPath, "utf-8")) as {
        contentType: string;
        filename: string;
        updatedAt: string;
      };
      return {
        kind,
        contentType: meta.contentType,
        filename: meta.filename,
        data: fs.readFileSync(binPath),
        updatedAt: meta.updatedAt,
      };
    }
  } catch {
    // Fallback to static public/ files
  }
  return null;
}
