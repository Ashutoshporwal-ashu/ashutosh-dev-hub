import type {
  BlogPost,
  CodingStats,
  ExperienceItem,
  JourneyItem,
  Profile,
  Project,
  TechItem,
} from "@/types/portfolio";

export const SEED_PROFILE: Profile = {
  name: "Ashutosh Porwal",
  role: "Full-Stack Developer",
  tagline:
    "A developer passionate about backend engineering, scalable systems, and full-stack development. I enjoy understanding how things work under the hood and building solutions that make a difference.",
  location: "Nagpur, India",
  availability: "Open to SWE Internships",
  isAvailable: true,
  avatarUrl: "/images/avatar.jpg",
  resumeUrl: "/resume.pdf",
  aboutIntro:
    "I'm Ashutosh Porwal, a 3rd-year B.Tech student at IIIT Nagpur passionate about Backend Architecture, System Design, and Real-Time Web Applications.",
  aboutStory: [
    "I am currently pursuing my Bachelor of Technology in Electronics and Communication Engineering (2024 – 2028) at the Indian Institute of Information Technology (IIIT) Nagpur.",
    "I enjoy architecting scalable REST APIs, real-time WebSocket systems, and clean React interfaces—while sharpening my core CS fundamentals (DSA, OOP, DBMS, OS, Computer Networks) across LeetCode, Codeforces, and CodeChef.",
  ],
  interests: [
    "Backend Architecture",
    "System Design & Scalability",
    "Real-Time WebSockets",
    "Competitive Programming",
    "Database Optimization",
  ],
  currentlyLearning: [
    {
      name: "Backend Architecture & System Design",
      detail: "Scalable REST APIs, caching & database query optimization",
      progress: 80,
    },
    {
      name: "Competitive Programming & DSA",
      detail: "Graphs, Dynamic Programming & Tree algorithms (800+ solved)",
      progress: 85,
    },
    {
      name: "Docker & Cloud Tooling",
      detail: "Containerized Node.js services & CI/CD workflows",
      progress: 60,
    },
  ],
  socials: {
    github: "https://github.com/Ashutoshporwal-ashu",
    linkedin: "https://www.linkedin.com/in/ashutoshporwal14/",
    leetcode: "https://leetcode.com/u/Ashutoshporwal/",
    codeforces: "https://codeforces.com/profile/ashutoshporwal16",
    codechef: "https://www.codechef.com/users/free_moles_06",
    email: "ashutoshporwal77@gmail.com",
  },
};

export const SEED_TECH_STACK: TechItem[] = [
  { id: "cpp", name: "C++", category: "Languages", level: "Core", summary: "Competitive programming, STL & algorithmic problem solving" },
  { id: "js", name: "JavaScript", category: "Languages", level: "Core", summary: "Full-stack async programming across Node.js & React" },
  { id: "java", name: "Java", category: "Languages", level: "Proficient", summary: "Object-oriented design & core CS implementation" },
  { id: "py", name: "Python", category: "Languages", level: "Proficient", summary: "Scripting, problem solving & API integrations" },
  { id: "sql", name: "SQL", category: "Languages", level: "Proficient", summary: "Relational queries, joins & schema design" },
  { id: "react", name: "React.js", category: "Frontend", level: "Core", summary: "Interactive single-page apps & real-time UI state" },
  { id: "tw", name: "Tailwind CSS", category: "Frontend", level: "Core", summary: "Responsive, minimal & modern UI styling" },
  { id: "htmlcss", name: "HTML5 & CSS3", category: "Frontend", level: "Core", summary: "Semantic markup, accessibility & layout systems" },
  { id: "node", name: "Node.js", category: "Backend", level: "Core", summary: "Scalable server-side JavaScript & REST APIs" },
  { id: "express", name: "Express.js", category: "Backend", level: "Core", summary: "Middleware pipelines, routing & Multer file uploads" },
  { id: "socketio", name: "Socket.IO", category: "Backend", level: "Core", summary: "Low-latency bidirectional WebSocket communication" },
  { id: "jwt", name: "JWT Auth", category: "Backend", level: "Core", summary: "Access/refresh tokens with HTTP-only cookies & CSRF/XSS safety" },
  { id: "mongo", name: "MongoDB & Mongoose", category: "Databases", level: "Core", summary: "Document modeling & complex Aggregation Pipelines" },
  { id: "firebase", name: "Firebase", category: "Databases", level: "Proficient", summary: "Realtime database & cloud backend services" },
  { id: "docker", name: "Docker", category: "Tools", level: "Exploring", summary: "Containerized environments & reproducible builds" },
  { id: "git", name: "Git, GitHub & Vercel", category: "Tools", level: "Core", summary: "Version control, collaboration & cloud deployments" },
  { id: "postman", name: "Postman & Cloudinary", category: "Tools", level: "Proficient", summary: "API testing, media optimization & Gemini API integration" },
];

export const SEED_PROJECTS: Project[] = [
  {
    id: "proj-1",
    slug: "code-sync-collaborative-workspace",
    title: "Code Sync — AI-Powered Collaborative Workspace",
    summary:
      "Real-time full-stack collaborative code editor with WebSocket keystroke sync, JWT-protected private rooms, Gemini AI assistant, and remote code execution for C++, Java, and Python.",
    category: "Full-Stack",
    featured: true,
    year: "2026",
    techStack: ["React", "Node.js", "MongoDB", "Socket.io", "Gemini AI API", "JWT"],
    githubUrl: "https://github.com/Ashutoshporwal-ashu",
    liveUrl: "https://codesync-pro-tau.vercel.app/",
    imageUrl: "/images/codesync.jpg",
    metrics: "Real-time keystroke sync · C++, Java & Python execution",
    architecture:
      "Built on the MERN stack with Socket.IO rooms for isolated public and private collaboration. JWT authentication secures private workspaces, while debounced auto-save batches editor updates to MongoDB and a compilation REST API powers an integrated terminal.",
    features: [
      "Real-time keystroke synchronization across public & private rooms via Socket.IO",
      "JWT-authenticated private rooms with debounced auto-save to reduce DB load",
      "Google Gemini AI API integration for context-aware coding help, bug detection & explanations",
      "Remote code execution for C++, Java, and Python in a custom terminal interface",
    ],
    challenges: [
      {
        problem: "Saving every keystroke directly to MongoDB created unnecessary write load on the backend.",
        solution: "Implemented auto-save debouncing logic so edits batch cleanly before persisting to MongoDB.",
      },
      {
        problem: "Keeping private collaborative rooms isolated and secure during real-time sync.",
        solution: "Added JWT-based room authorization middleware on both REST endpoints and WebSocket handshakes.",
      },
    ],
    published: true,
  },
  {
    id: "proj-2",
    slug: "vidstream-video-platform-api",
    title: "VidStream — Scalable Video Platform API",
    summary:
      "Scalable RESTful backend mirroring core YouTube workflows: video uploads, subscriptions, nested comments, watch history, and creator analytics.",
    category: "Systems",
    featured: true,
    year: "2026",
    techStack: ["Node.js", "Express.js", "MongoDB", "JWT", "Cloudinary", "Multer"],
    githubUrl: "https://github.com/Ashutoshporwal-ashu",
    imageUrl: "/images/project-3.svg",
    metrics: "MongoDB Aggregation Pipelines · HTTP-only JWT security",
    architecture:
      "Modular Express.js REST architecture backed by MongoDB Aggregation Pipelines for watch history, nested comment threads, and creator analytics. Media assets stream through Multer middleware to Cloudinary, secured with dual access/refresh JWTs in HTTP-only cookies.",
    features: [
      "User authentication with access & refresh tokens (JWT) in HTTP-only cookies",
      "Complex MongoDB Aggregation Pipelines for watch history, nested comments & creator analytics",
      "Secure video and thumbnail upload pipeline using Multer & Cloudinary API",
      "Subscriptions, likes, comments, and engagement tracking endpoints",
    ],
    challenges: [
      {
        problem: "Fetching nested comments, watch history, and creator stats with multiple round-trips slowed responses.",
        solution: "Formulated optimized MongoDB Aggregation Pipelines to compute joined analytics in a single query.",
      },
      {
        problem: "Protecting session tokens from XSS and CSRF vulnerabilities.",
        solution: "Configured short-lived access tokens paired with HTTP-only refresh token cookies.",
      },
    ],
    published: true,
  },
];

export const SEED_JOURNEY: JourneyItem[] = [
  {
    id: "j-1",
    year: "2026",
    title: "Full-Stack & Scalable Backend Engineering",
    subtitle: "Code Sync & VidStream",
    description:
      "Built real-time collaborative systems with Socket.IO + Gemini AI and scalable Express/MongoDB APIs with aggregation pipelines and JWT security.",
    type: "milestone",
  },
  {
    id: "j-2",
    year: "2025 – 2026",
    title: "Competitive Programming & DSA Milestone",
    subtitle: "800+ Problems Solved · 4★ CodeChef · 1700+ LeetCode",
    description:
      "Reached 4-Star (1400+) on CodeChef and 1700+ rating on LeetCode while mastering core CS subjects: DSA, OOP, DBMS, OS, and Computer Networks.",
    type: "achievement",
  },
  {
    id: "j-3",
    year: "2024 – 2028",
    title: "B.Tech at IIIT Nagpur",
    subtitle: "Indian Institute of Information Technology, Nagpur",
    description:
      "Started Bachelor of Technology in Electronics and Communication Engineering, focusing heavily on software engineering and backend systems.",
    type: "education",
  },
];

export const SEED_EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "B.Tech Student & Software Developer",
    company: "IIIT Nagpur (Academic & Personal Projects)",
    period: "2024 – Present (3rd Year)",
    location: "Nagpur, India",
    type: "Open Source",
    highlights: [
      "Currently seeking Software Engineering (SWE) Internships to apply full-stack and backend engineering skills in production teams.",
      "Built real-world backend & MERN applications including Code Sync (WebSockets + Gemini AI) and VidStream (scalable REST API + MongoDB Aggregations).",
      "Solved 800+ algorithmic problems across LeetCode (1700+ rating), CodeChef (4★, 1400+), Codeforces, and GeeksforGeeks.",
    ],
    tech: ["C++", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"],
  },
];

export const SEED_BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    slug: "debouncing-autosave-and-websockets-in-code-sync",
    title: "Designing Debounced Auto-Save & Room Isolation in a Real-Time Code Editor",
    excerpt:
      "How I balanced instant Socket.IO keystroke sync with MongoDB write efficiency while building Code Sync.",
    content: `## The Real-Time vs. Database Trade-Off

In a collaborative code editor, every keystroke needs to reach connected peers immediately over WebSockets, but writing every single keystroke to MongoDB will quickly bottleneck your database.

## 1. Separate Broadcast from Persistence
Broadcast keystroke diffs immediately to the Socket.IO room so collaborators see updates in real time, while scheduling persistence on a debounced timer.

## 2. Securing Private Rooms with JWT
Validate JWT tokens during both REST room creation and Socket.IO handshake middleware so unauthorized clients cannot join or emit events into private rooms.`,
    tags: ["Node.js", "Socket.IO", "MongoDB"],
    publishedAt: "2026-09-10",
    readingTime: "4 min read",
    published: true,
  },
  {
    id: "blog-2",
    slug: "mongodb-aggregation-pipelines-and-jwt-cookies",
    title: "MongoDB Aggregation Pipelines & HTTP-Only JWT Auth in VidStream",
    excerpt:
      "Structuring watch history, nested comments, and secure refresh-token authentication in a Node.js backend.",
    content: `## Why Aggregation Pipelines Matter

Instead of making N+1 queries from Express to stitch together video metadata, channel subscribers, and nested comments, MongoDB Aggregation Pipelines let the database compute the projection in a single pass.

## Secure Access + Refresh Tokens
Storing refresh tokens in HTTP-only cookies alongside short-lived access tokens protects users against XSS token theft while keeping APIs stateless.`,
    tags: ["Backend", "MongoDB", "JWT"],
    publishedAt: "2026-07-24",
    readingTime: "4 min read",
    published: true,
  },
];

export const SEED_CODING_STATS: CodingStats = {
  github: {
    username: "Ashutoshporwal-ashu",
    repos: 12,
    followers: 10,
    stars: 15,
    contributions: Array(56).fill(0),
    source: "fallback",
  },
  leetcode: {
    username: "Ashutoshporwal",
    solved: 800,
    easy: 280,
    medium: 420,
    hard: 100,
    ranking: 1700,
    source: "fallback",
  },
  codeforces: {
    handle: "ashutoshporwal16",
    rating: 1200,
    maxRating: 1250,
    rank: "pupil",
    source: "fallback",
  },
  codechef: {
    handle: "free_moles_06",
    rating: 1400,
    stars: "3★",
    source: "fallback",
  },
};
