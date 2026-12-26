import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import { isAdminAuthenticated } from "@/lib/auth";
import { isMongoConfigured } from "@/lib/db";
import {
  getAnalytics,
  getBlogs,
  getMessages,
  getProfile,
  getProjects,
} from "@/services/portfolioService";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const [projects, blogs, messages, analytics, profile] = authenticated
    ? await Promise.all([
        getProjects(true),
        getBlogs(true),
        getMessages(),
        getAnalytics(),
        getProfile(),
      ])
    : [[], [], [], [], null];

  return (
    <AdminDashboardClient
      initialAuthenticated={authenticated}
      mongoConnected={isMongoConfigured()}
      initialProfile={profile}
      initialProjects={projects}
      initialBlogs={blogs}
      initialMessages={messages}
      initialAnalytics={analytics}
    />
  );
}
