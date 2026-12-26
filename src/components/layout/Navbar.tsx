"use client";

import { m } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CommandPalette } from "@/components/interactive/CommandPalette";
import { ThemeToggle } from "@/components/interactive/ThemeToggle";
import { EASE_SMOOTH } from "@/lib/motion";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({
  name,
  email,
  resumeUrl,
}: {
  name: string;
  email: string;
  resumeUrl: string;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-3 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl rounded-2xl border border-zinc-200/75 bg-white/75 px-4 shadow-sm backdrop-blur-xl transition-colors dark:border-zinc-800/80 dark:bg-zinc-900/70">
        <div className="flex h-14 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-xl bg-zinc-900 text-xs text-white dark:bg-zinc-100 dark:text-zinc-950">
              {name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)}
            </span>
            <span>{name}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-xl px-3.5 py-1.5 text-sm transition-colors",
                    active
                      ? "font-medium text-zinc-950 dark:text-zinc-50"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
                  )}
                >
                  {active && (
                    <m.span
                      layoutId="navbar-active-pill"
                      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                      className="absolute inset-0 -z-10 rounded-xl border border-amber-500/25 bg-amber-500/10 dark:border-amber-400/25 dark:bg-amber-400/10"
                    />
                  )}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <CommandPalette email={email} resumeUrl={resumeUrl} />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white/80 text-zinc-700 md:hidden dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-zinc-200/70 py-3 md:hidden dark:border-zinc-800/80"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-3 py-2 text-sm",
                      active
                        ? "bg-amber-500/10 font-medium text-amber-700 dark:text-amber-400"
                        : "text-zinc-600 dark:text-zinc-400"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
