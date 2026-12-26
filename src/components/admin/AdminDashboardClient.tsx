"use client";

import {
  BarChart3,
  Check,
  Database,
  FileText,
  FolderGit2,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Save,
  Settings,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type {
  BlogPost,
  ContactMessage,
  PageViewRecord,
  Profile,
  Project,
} from "@/types/portfolio";

type Tab = "analytics" | "profile" | "projects" | "blogs" | "messages";

export function AdminDashboardClient({
  initialAuthenticated,
  mongoConnected,
  initialProfile,
  initialProjects,
  initialBlogs,
  initialMessages,
  initialAnalytics,
}: {
  initialAuthenticated: boolean;
  mongoConnected: boolean;
  initialProfile: Profile | null;
  initialProjects: Project[];
  initialBlogs: BlogPost[];
  initialMessages: ContactMessage[];
  initialAnalytics: PageViewRecord[];
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<Tab>("analytics");
  const [toast, setToast] = useState("");

  const [profile, setProfile] = useState<Profile | null>(initialProfile);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [analytics, setAnalytics] =
    useState<PageViewRecord[]>(initialAnalytics);

  // Project form state (supports both create & edit)
  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [projTitle, setProjTitle] = useState("");
  const [projSummary, setProjSummary] = useState("");
  const [projCategory, setProjCategory] =
    useState<Project["category"]>("Full-Stack");
  const [projYear, setProjYear] = useState(String(new Date().getFullYear()));
  const [projTech, setProjTech] = useState("React, Node.js, MongoDB");
  const [projGithub, setProjGithub] = useState("");
  const [projLive, setProjLive] = useState("");
  const [projImageUrl, setProjImageUrl] = useState("/images/project-1.svg");
  const [projArch, setProjArch] = useState("");
  const [projFeatured, setProjFeatured] = useState(true);

  // Blog form state (supports both create & edit)
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogTitle, setBlogTitle] = useState("");
  const [blogExcerpt, setBlogExcerpt] = useState("");
  const [blogTags, setBlogTags] = useState("Engineering");
  const [blogContent, setBlogContent] = useState("");

  // Upload state
  const [uploading, setUploading] = useState<"avatar" | "resume" | "project" | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const refreshAdminData = async () => {
    const [prRes, pRes, bRes, mRes, aRes] = await Promise.all([
      fetch("/api/admin/profile"),
      fetch("/api/admin/projects"),
      fetch("/api/admin/blogs"),
      fetch("/api/admin/messages"),
      fetch("/api/analytics"),
    ]);
    if (prRes.ok) setProfile(((await prRes.json()) as { profile: Profile }).profile);
    if (pRes.ok) setProjects(((await pRes.json()) as { projects: Project[] }).projects);
    if (bRes.ok) setBlogs(((await bRes.json()) as { blogs: BlogPost[] }).blogs);
    if (mRes.ok) setMessages(((await mRes.json()) as { messages: ContactMessage[] }).messages);
    if (aRes.ok) setAnalytics(((await aRes.json()) as { analytics: PageViewRecord[] }).analytics);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) {
      setAuthError("Invalid credentials.");
      return;
    }
    setAuthenticated(true);
    await refreshAdminData();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setPassword("");
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    const res = await fetch("/api/admin/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    if (res.ok) {
      const data = (await res.json()) as { profile: Profile };
      setProfile(data.profile);
      showToast("Profile updated!");
    }
  };

  const handleUploadAsset = async (
    kind: "avatar" | "resume" | "project",
    file: File | undefined
  ) => {
    if (!file) return;
    setUploading(kind);
    try {
      const fd = new FormData();
      fd.append("kind", kind);
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok) {
        showToast(data.error || "Upload failed");
        return;
      }
      if (kind === "project" && data.url) {
        setProjImageUrl(data.url);
        showToast("Project cover photo uploaded!");
        return;
      }
      if (profile && data.url) {
        setProfile({
          ...profile,
          avatarUrl: kind === "avatar" ? data.url : profile.avatarUrl,
          resumeUrl: kind === "resume" ? data.url : profile.resumeUrl,
        });
      }
      showToast(kind === "avatar" ? "Profile photo updated!" : "Resume PDF updated!");
    } finally {
      setUploading(null);
    }
  };

  const resetProjectForm = () => {
    setEditingProjId(null);
    setProjTitle("");
    setProjSummary("");
    setProjCategory("Full-Stack");
    setProjYear(String(new Date().getFullYear()));
    setProjTech("React, Node.js, MongoDB");
    setProjGithub("");
    setProjLive("");
    setProjImageUrl("/images/project-1.svg");
    setProjArch("");
    setProjFeatured(true);
  };

  const startEditProject = (p: Project) => {
    setEditingProjId(p.id);
    setProjTitle(p.title);
    setProjSummary(p.summary);
    setProjCategory(p.category);
    setProjYear(p.year);
    setProjTech(p.techStack.join(", "));
    setProjGithub(p.githubUrl || "");
    setProjLive(p.liveUrl || "");
    setProjImageUrl(p.imageUrl || "/images/project-1.svg");
    setProjArch(p.architecture);
    setProjFeatured(p.featured);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) return;
    const existing = editingProjId
      ? projects.find((p) => p.id === editingProjId)
      : undefined;

    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingProjId || undefined,
        slug: existing?.slug,
        title: projTitle,
        summary: projSummary || "Full-stack engineering project.",
        category: projCategory,
        featured: projFeatured,
        year: projYear || String(new Date().getFullYear()),
        techStack: projTech.split(",").map((s) => s.trim()).filter(Boolean),
        githubUrl: projGithub.trim() || undefined,
        liveUrl: projLive.trim() || undefined,
        imageUrl: projImageUrl.trim() || "/images/project-1.svg",
        architecture:
          projArch.trim() ||
          existing?.architecture ||
          "Modular full-stack architecture.",
        features: existing?.features || ["Responsive UI", "REST API integration"],
        challenges: existing?.challenges || [],
        published: true,
      }),
    });
    if (res.ok) {
      const { project } = (await res.json()) as { project: Project };
      setProjects((prev) =>
        editingProjId
          ? prev.map((p) => (p.id === project.id ? project : p))
          : [project, ...prev]
      );
      resetProjectForm();
      showToast(editingProjId ? "Project updated!" : "Project published!");
    }
  };

  const handleDeleteProject = async (id: string) => {
    const res = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      if (editingProjId === id) resetProjectForm();
      showToast("Project deleted.");
    }
  };

  const resetBlogForm = () => {
    setEditingBlogId(null);
    setBlogTitle("");
    setBlogExcerpt("");
    setBlogTags("Engineering");
    setBlogContent("");
  };

  const startEditBlog = (b: BlogPost) => {
    setEditingBlogId(b.id);
    setBlogTitle(b.title);
    setBlogExcerpt(b.excerpt);
    setBlogTags(b.tags.join(", "));
    setBlogContent(b.content);
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim()) return;
    const existing = editingBlogId
      ? blogs.find((b) => b.id === editingBlogId)
      : undefined;

    const res = await fetch("/api/admin/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingBlogId || undefined,
        slug: existing?.slug,
        title: blogTitle,
        excerpt: blogExcerpt || "Technical article summary.",
        content: blogContent || "## Overview\n\nArticle content goes here.",
        tags: blogTags.split(",").map((t) => t.trim()).filter(Boolean),
        publishedAt: existing?.publishedAt || new Date().toISOString().slice(0, 10),
        published: true,
      }),
    });
    if (res.ok) {
      const { blog } = (await res.json()) as { blog: BlogPost };
      setBlogs((prev) =>
        editingBlogId
          ? prev.map((b) => (b.id === blog.id ? blog : b))
          : [blog, ...prev]
      );
      resetBlogForm();
      showToast(editingBlogId ? "Article updated!" : "Article published!");
    }
  };

  const handleDeleteBlog = async (id: string) => {
    const res = await fetch(`/api/admin/blogs?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setBlogs((prev) => prev.filter((b) => b.id !== id));
      if (editingBlogId === id) resetBlogForm();
      showToast("Article deleted.");
    }
  };

  const handleToggleRead = async (id: string, read: boolean) => {
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, read }),
    });
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, read } : m))
      );
    }
  };

  const handleDeleteMessage = async (id: string) => {
    const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
      showToast("Message deleted.");
    }
  };

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 text-amber-500">
            <Settings className="h-5 w-5" />
            <span className="font-mono text-xs uppercase tracking-widest">
              Admin Access
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Portfolio Dashboard
          </h1>
          <p className="mt-1 text-xs text-zinc-500">
            Sign in with your admin credentials from <code>.env.local</code>.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
            {authError && <p className="text-xs text-rose-500">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-zinc-900 py-2.5 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              Sign In
            </button>
          </form>

          <Link
            href="/"
            className="mt-4 block text-center font-mono text-xs text-zinc-500 hover:text-amber-500"
          >
            ← Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const totalViews = analytics.reduce((acc, a) => acc + a.count, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-500">
              CMS & Analytics
            </p>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                mongoConnected
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-500"
                  : "border-amber-500/30 bg-amber-500/10 text-amber-500"
              }`}
            >
              <Database className="h-2.5 w-2.5" />
              {mongoConnected ? "MongoDB Connected" : "Local File Fallback"}
            </span>
          </div>
          <h1 className="mt-1 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Admin Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {toast && (
            <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-500">
              {toast}
            </span>
          )}
          <Link
            href="/"
            className="rounded-xl border border-zinc-200 px-3 py-1.5 text-xs font-medium dark:border-zinc-800"
          >
            View Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "analytics", label: "Analytics", icon: <BarChart3 className="h-4 w-4" /> },
          { id: "profile", label: "Profile & Resume", icon: <User className="h-4 w-4" /> },
          { id: "projects", label: `Projects (${projects.length})`, icon: <FolderGit2 className="h-4 w-4" /> },
          { id: "blogs", label: `Blogs (${blogs.length})`, icon: <FileText className="h-4 w-4" /> },
          { id: "messages", label: `Messages (${messages.length})`, icon: <Mail className="h-4 w-4" /> },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id as Tab)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
              tab === item.id
                ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                : "border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {tab === "analytics" && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="font-mono text-xs text-zinc-500">Total Page Views</p>
              <p className="mt-2 text-3xl font-semibold">{totalViews}</p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="font-mono text-xs text-zinc-500">Published Projects</p>
              <p className="mt-2 text-3xl font-semibold">{projects.length}</p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="font-mono text-xs text-zinc-500">Inbox Messages</p>
              <p className="mt-2 text-3xl font-semibold">{messages.length}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Traffic by Route
            </h2>
            <div className="mt-4 space-y-2.5">
              {analytics.length === 0 ? (
                <p className="text-xs text-zinc-500">No page views recorded yet.</p>
              ) : (
                analytics.map((row) => (
                  <div
                    key={row.path}
                    className="flex items-center justify-between rounded-xl border border-zinc-100 px-3.5 py-2 text-sm dark:border-zinc-800"
                  >
                    <span className="font-mono text-xs">{row.path}</span>
                    <span className="font-mono text-xs font-semibold text-amber-500">
                      {row.count} views
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {tab === "profile" && profile && (
        <div className="space-y-6">
          {/* Upload Photo & Resume */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="text-sm font-semibold">Profile Photo</p>
              <p className="mt-1 text-xs text-zinc-500">
                Upload a JPG, PNG, or WebP (max 4 MB). Stored permanently in DB.
              </p>
              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-medium hover:border-amber-500/50 dark:border-zinc-800">
                <Upload className="h-3.5 w-3.5" />
                {uploading === "avatar" ? "Uploading..." : "Upload New Photo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleUploadAsset("avatar", e.target.files?.[0])}
                />
              </label>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <p className="text-sm font-semibold">Resume PDF</p>
              <p className="mt-1 text-xs text-zinc-500">
                Upload your latest PDF resume (max 4 MB). Updates Resume button instantly.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-medium hover:border-amber-500/50 dark:border-zinc-800">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading === "resume" ? "Uploading..." : "Upload New PDF"}
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => handleUploadAsset("resume", e.target.files?.[0])}
                  />
                </label>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-amber-500 hover:underline"
                >
                  Preview PDF
                </a>
              </div>
            </div>
          </div>

          {/* Profile Info Form */}
          <form
            onSubmit={handleSaveProfile}
            className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <h2 className="text-sm font-semibold">Profile & Social Links</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                placeholder="Full Name"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <input
                type="text"
                value={profile.role}
                onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                placeholder="Headline Role"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <textarea
              rows={2}
              value={profile.tagline}
              onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
              placeholder="Hero Tagline"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="email"
                value={profile.socials.email}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    socials: { ...profile.socials, email: e.target.value },
                  })
                }
                placeholder="Email"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <input
                type="text"
                value={profile.socials.github}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    socials: { ...profile.socials, github: e.target.value },
                  })
                }
                placeholder="GitHub URL"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <input
                type="text"
                value={profile.socials.linkedin}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    socials: { ...profile.socials, linkedin: e.target.value },
                  })
                }
                placeholder="LinkedIn URL"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <input
                type="text"
                value={profile.socials.leetcode}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    socials: { ...profile.socials, leetcode: e.target.value },
                  })
                }
                placeholder="LeetCode URL"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              <Save className="h-3.5 w-3.5" />
              Save Profile
            </button>
          </form>
        </div>
      )}

      {tab === "projects" && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveProject}
            className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                {editingProjId ? "Edit Project" : "Add New Project"}
              </h2>
              {editingProjId && (
                <button
                  type="button"
                  onClick={resetProjectForm}
                  className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900"
                >
                  <X className="h-3.5 w-3.5" />
                  Cancel Edit
                </button>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="Project Title"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <input
                type="text"
                value={projTech}
                onChange={(e) => setProjTech(e.target.value)}
                placeholder="Tech stack (comma separated)"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <select
                value={projCategory}
                onChange={(e) =>
                  setProjCategory(e.target.value as Project["category"])
                }
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              >
                <option value="Full-Stack">Full-Stack</option>
                <option value="Frontend">Frontend</option>
                <option value="Systems">Systems</option>
                <option value="AI / Tools">AI / Tools</option>
              </select>
              <input
                type="text"
                value={projYear}
                onChange={(e) => setProjYear(e.target.value)}
                placeholder="Year (e.g. 2026)"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <input
                type="url"
                value={projGithub}
                onChange={(e) => setProjGithub(e.target.value)}
                placeholder="GitHub Repo URL (optional)"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <input
                type="url"
                value={projLive}
                onChange={(e) => setProjLive(e.target.value)}
                placeholder="Live Demo URL (optional)"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium hover:border-amber-500/50 dark:border-zinc-800 dark:bg-zinc-900">
                <Upload className="h-3.5 w-3.5" />
                {uploading === "project" ? "Uploading..." : "Upload Front/Cover Photo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleUploadAsset("project", e.target.files?.[0])}
                />
              </label>
              <input
                type="text"
                value={projImageUrl}
                onChange={(e) => setProjImageUrl(e.target.value)}
                placeholder="Or paste cover image URL"
                className="min-w-[200px] flex-1 bg-transparent font-mono text-xs text-zinc-600 focus:outline-none dark:text-zinc-400"
              />
            </div>
            <input
              type="text"
              value={projSummary}
              onChange={(e) => setProjSummary(e.target.value)}
              placeholder="Short summary"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
            <textarea
              rows={2}
              value={projArch}
              onChange={(e) => setProjArch(e.target.value)}
              placeholder="System architecture notes (optional)"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <input
                type="checkbox"
                checked={projFeatured}
                onChange={(e) => setProjFeatured(e.target.checked)}
              />
              Show on Home page (Featured)
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              {editingProjId ? <Save className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {editingProjId ? "Update Project" : "Publish Project"}
            </button>
          </form>

          <div className="space-y-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-50">
                    {p.title}
                  </p>
                  <p className="text-xs text-zinc-500">{p.summary}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEditProject(p)}
                    aria-label={`Edit ${p.title}`}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-amber-500/10 hover:text-amber-500"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p.id)}
                    aria-label={`Delete ${p.title}`}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "blogs" && (
        <div className="space-y-6">
          <form
            onSubmit={handleSaveBlog}
            className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                {editingBlogId ? "Edit Article" : "Publish New Article"}
              </h2>
              {editingBlogId && (
                <button
                  type="button"
                  onClick={resetBlogForm}
                  className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900"
                >
                  <X className="h-3.5 w-3.5" />
                  Cancel Edit
                </button>
              )}
            </div>
            <input
              type="text"
              required
              value={blogTitle}
              onChange={(e) => setBlogTitle(e.target.value)}
              placeholder="Article Title"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={blogExcerpt}
                onChange={(e) => setBlogExcerpt(e.target.value)}
                placeholder="Short excerpt"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
              <input
                type="text"
                value={blogTags}
                onChange={(e) => setBlogTags(e.target.value)}
                placeholder="Tags (comma separated)"
                className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
            <textarea
              rows={5}
              value={blogContent}
              onChange={(e) => setBlogContent(e.target.value)}
              placeholder="Markdown content (## Heading, paragraphs...)"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              {editingBlogId ? <Save className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {editingBlogId ? "Update Article" : "Publish Article"}
            </button>
          </form>

          <div className="space-y-3">
            {blogs.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-50">
                    {b.title}
                  </p>
                  <p className="text-xs text-zinc-500">{b.excerpt}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEditBlog(b)}
                    aria-label={`Edit ${b.title}`}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-amber-500/10 hover:text-amber-500"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteBlog(b.id)}
                    aria-label={`Delete ${b.title}`}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "messages" && (
        <div className="space-y-3">
          {messages.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-zinc-300 py-12 text-center text-sm text-zinc-500 dark:border-zinc-800">
              No contact messages yet.
            </p>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                      {m.subject}
                    </p>
                    <p className="font-mono text-xs text-zinc-500">
                      {m.name} ({m.email})
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleRead(m.id, !m.read)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs ${
                        m.read
                          ? "border-emerald-500/30 text-emerald-500"
                          : "border-zinc-200 text-zinc-500 dark:border-zinc-800"
                      }`}
                    >
                      <Check className="h-3 w-3" />
                      {m.read ? "Read" : "Mark Read"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(m.id)}
                      aria-label="Delete message"
                      className="rounded-lg p-1.5 text-zinc-400 hover:text-rose-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
                  {m.message}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
