import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ThemeAndMotionProvider } from "@/components/providers/ThemeAndMotionProvider";
import { SEED_PROFILE } from "@/data/seed";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SEED_PROFILE.name} — ${SEED_PROFILE.role}`,
    template: `%s | ${SEED_PROFILE.name}`,
  },
  description: SEED_PROFILE.tagline,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${SEED_PROFILE.name} — ${SEED_PROFILE.role}`,
    description: SEED_PROFILE.tagline,
    siteName: SEED_PROFILE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SEED_PROFILE.name} — ${SEED_PROFILE.role}`,
    description: SEED_PROFILE.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <ThemeAndMotionProvider>{children}</ThemeAndMotionProvider>
      </body>
    </html>
  );
}
