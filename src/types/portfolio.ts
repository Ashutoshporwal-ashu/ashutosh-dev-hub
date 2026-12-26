export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter?: string;
  leetcode: string;
  codeforces: string;
  codechef: string;
  email: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  isAvailable: boolean;
  avatarUrl: string;
  resumeUrl: string;
  aboutIntro: string;
  aboutStory: string[];
  interests: string[];
  currentlyLearning: {
    name: string;
    detail: string;
    progress: number;
  }[];
  socials: SocialLinks;
}

export type TechCategory =
  | "All"
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Tools";

export interface TechItem {
  id: string;
  name: string;
  category: Exclude<TechCategory, "All">;
  level: "Core" | "Proficient" | "Exploring";
  summary: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: "Full-Stack" | "Frontend" | "Systems" | "AI / Tools";
  featured: boolean;
  year: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl: string;
  metrics?: string;
  architecture: string;
  features: string[];
  challenges: {
    problem: string;
    solution: string;
  }[];
  published: boolean;
}

export interface JourneyItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: "milestone" | "education" | "achievement";
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: "Internship" | "Full-Time" | "Freelance" | "Open Source";
  highlights: string[];
  tech: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  publishedAt: string;
  readingTime: string;
  published: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PageViewRecord {
  path: string;
  count: number;
  lastVisitedAt: string;
}

export interface CodingStats {
  github: {
    username: string;
    repos: number;
    followers: number;
    stars: number;
    contributions: number[];
    source: "live" | "fallback";
  };
  leetcode: {
    username: string;
    solved: number;
    easy: number;
    medium: number;
    hard: number;
    ranking: number;
    source: "live" | "fallback";
  };
  codeforces: {
    handle: string;
    rating: number;
    maxRating: number;
    rank: string;
    source: "live" | "fallback";
  };
  codechef: {
    handle: string;
    rating: number;
    stars: string;
    source: "live" | "fallback";
  };
}
