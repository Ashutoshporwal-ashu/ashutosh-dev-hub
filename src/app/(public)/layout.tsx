import type { ReactNode } from "react";
import { AnalyticsTracker } from "@/components/interactive/AnalyticsTracker";
import { BackToTop } from "@/components/interactive/BackToTop";
import { CustomCursor } from "@/components/interactive/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getProfile } from "@/services/portfolioService";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const profile = await getProfile();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.13),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),transparent_65%)]"
      />
      <CustomCursor />
      <AnalyticsTracker />
      <Navbar
        name={profile.name}
        email={profile.socials.email}
        resumeUrl={profile.resumeUrl}
      />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        {children}
      </main>
      <Footer profile={profile} />
      <BackToTop />
    </div>
  );
}
