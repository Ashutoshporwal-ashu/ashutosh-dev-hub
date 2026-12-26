"use client";

import {
  Briefcase,
  Code2,
  Copy,
  FileDown,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Search,
  Shield,
  Sun,
  User,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

interface CommandItem {
  id: string;
  label: string;
  group: "Navigation" | "Actions";
  keywords: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({
  email,
  resumeUrl,
}: {
  email: string;
  resumeUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "home",
        label: "Go to Home",
        group: "Navigation",
        keywords: "home hero overview",
        icon: <Home className="h-4 w-4" />,
        action: () => router.push("/"),
      },
      {
        id: "about",
        label: "About, Journey & DSA",
        group: "Navigation",
        keywords: "about me journey timeline tech stack dsa leetcode codeforces",
        icon: <User className="h-4 w-4" />,
        action: () => router.push("/about"),
      },
      {
        id: "projects",
        label: "Projects & Case Studies",
        group: "Navigation",
        keywords: "projects work architecture demos",
        icon: <FolderGit2 className="h-4 w-4" />,
        action: () => router.push("/projects"),
      },
      {
        id: "blog",
        label: "Technical Blogs",
        group: "Navigation",
        keywords: "blog articles writing notes",
        icon: <FileText className="h-4 w-4" />,
        action: () => router.push("/blog"),
      },
      {
        id: "contact",
        label: "Contact Me",
        group: "Navigation",
        keywords: "contact hire message email",
        icon: <Mail className="h-4 w-4" />,
        action: () => router.push("/contact"),
      },
      {
        id: "dsa",
        label: "View DSA & Coding Stats",
        group: "Navigation",
        keywords: "dsa leetcode codeforces codechef",
        icon: <Code2 className="h-4 w-4" />,
        action: () => router.push("/about#dsa"),
      },
      {
        id: "exp",
        label: "View Experience",
        group: "Navigation",
        keywords: "experience internships work",
        icon: <Briefcase className="h-4 w-4" />,
        action: () => router.push("/about#experience"),
      },
      {
        id: "admin",
        label: "Admin Dashboard",
        group: "Navigation",
        keywords: "admin cms dashboard manage",
        icon: <Shield className="h-4 w-4" />,
        action: () => router.push("/admin"),
      },
      {
        id: "theme",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Mode`,
        group: "Actions",
        keywords: "theme dark light mode",
        icon:
          resolvedTheme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          ),
        action: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "copy-email",
        label: copied ? "Email Copied!" : `Copy Email (${email})`,
        group: "Actions",
        keywords: "copy email mail",
        icon: <Copy className="h-4 w-4" />,
        action: () => {
          navigator.clipboard?.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "resume",
        label: "Download Resume (PDF)",
        group: "Actions",
        keywords: "resume cv pdf download",
        icon: <FileDown className="h-4 w-4" />,
        action: () => {
          window.open(resumeUrl, "_blank", "noopener,noreferrer");
        },
      },
    ],
    [router, resolvedTheme, setTheme, email, resumeUrl, copied]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  const runItem = (item: CommandItem) => {
    item.action();
    if (item.id !== "copy-email") {
      setOpen(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="hidden items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 font-mono text-xs text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
      >
        <Search className="h-3.5 w-3.5" />
        <span>Search</span>
        <kbd className="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 text-[10px] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
          Ctrl K
        </kbd>
      </button>

      {open &&
        mounted &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/55 p-4 pt-[14vh] backdrop-blur-xs"
            onClick={() => setOpen(false)}
          >
            <div
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-amber-200/80 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <Search className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setActiveIndex((i) =>
                        filtered.length ? (i + 1) % filtered.length : 0
                      );
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setActiveIndex((i) =>
                        filtered.length
                          ? (i - 1 + filtered.length) % filtered.length
                          : 0
                      );
                    } else if (e.key === "Enter" && filtered[activeIndex]) {
                      e.preventDefault();
                      runItem(filtered[activeIndex]);
                    }
                  }}
                  placeholder="Type a command or search pages..."
                  className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close command palette"
                  className="rounded-md p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <p className="py-8 text-center text-sm text-zinc-500">
                    No matching commands found.
                  </p>
                ) : (
                  filtered.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => runItem(item)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        idx === activeIndex
                          ? "bg-amber-500/12 text-amber-700 dark:text-amber-400"
                          : "text-zinc-700 hover:bg-amber-50/70 dark:text-zinc-300 dark:hover:bg-zinc-900"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        {item.group}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
