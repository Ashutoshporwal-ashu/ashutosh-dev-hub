import fs from "node:fs";
import path from "node:path";
import {
  SEED_BLOGS,
  SEED_EXPERIENCE,
  SEED_JOURNEY,
  SEED_PROFILE,
  SEED_PROJECTS,
  SEED_TECH_STACK,
} from "@/data/seed";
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

export interface PortfolioStore {
  profile: Profile;
  techStack: TechItem[];
  projects: Project[];
  journey: JourneyItem[];
  experience: ExperienceItem[];
  blogs: BlogPost[];
  messages: ContactMessage[];
  analytics: PageViewRecord[];
}

const DATA_FILE = path.join(process.cwd(), "data", "portfolio.runtime.json");

function createInitialStore(): PortfolioStore {
  return {
    profile: structuredClone(SEED_PROFILE),
    techStack: structuredClone(SEED_TECH_STACK),
    projects: structuredClone(SEED_PROJECTS),
    journey: structuredClone(SEED_JOURNEY),
    experience: structuredClone(SEED_EXPERIENCE),
    blogs: structuredClone(SEED_BLOGS),
    messages: [],
    analytics: [],
  };
}

let memoryStore: PortfolioStore | null = null;

export function readStore(): PortfolioStore {
  if (memoryStore) return memoryStore;

  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      const parsed = JSON.parse(raw) as PortfolioStore;
      memoryStore = parsed;
      return memoryStore;
    }
  } catch {
    // Fall back to seed store if file is unreadable or corrupt
  }

  memoryStore = createInitialStore();
  return memoryStore;
}

export function writeStore(nextStore: PortfolioStore): void {
  memoryStore = nextStore;
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(nextStore, null, 2), "utf-8");
  } catch {
    // Read-only serverless filesystem (e.g., Vercel): keep in-memory store without crashing
  }
}
