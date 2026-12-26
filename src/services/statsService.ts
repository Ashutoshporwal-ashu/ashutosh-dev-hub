import { SEED_CODING_STATS } from "@/data/seed";
import type { CodingStats } from "@/types/portfolio";

async function fetchGitHubStats(
  username: string
): Promise<CodingStats["github"]> {
  try {
    const res = await fetch(`https://api.github.com/users/${username}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3500),
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return SEED_CODING_STATS.github;

    const user = (await res.json()) as {
      public_repos?: number;
      followers?: number;
    };

    const [reposRes, eventsRes] = await Promise.all([
      fetch(
        `https://api.github.com/users/${username}/repos?per_page=30&sort=updated`,
        {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(3500),
          headers: { Accept: "application/vnd.github+json" },
        }
      ),
      fetch(
        `https://api.github.com/users/${username}/events/public?per_page=100`,
        {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(3500),
          headers: { Accept: "application/vnd.github+json" },
        }
      ),
    ]);

    let stars = 0;
    if (reposRes.ok) {
      const repos = (await reposRes.json()) as { stargazers_count?: number }[];
      stars = repos.reduce((acc, r) => acc + (r.stargazers_count ?? 0), 0);
    }

    const contributions = Array<number>(56).fill(0);
    if (eventsRes.ok) {
      const events = (await eventsRes.json()) as { created_at?: string }[];
      const now = Date.now();
      const dayMs = 1000 * 60 * 60 * 24;
      for (const ev of events) {
        if (!ev.created_at) continue;
        const diffDays = Math.floor(
          (now - new Date(ev.created_at).getTime()) / dayMs
        );
        if (diffDays >= 0 && diffDays < 56) {
          contributions[55 - diffDays] += 1;
        }
      }
    }

    return {
      username,
      repos: user.public_repos ?? SEED_CODING_STATS.github.repos,
      followers: user.followers ?? SEED_CODING_STATS.github.followers,
      stars,
      contributions,
      source: "live",
    };
  } catch {
    return SEED_CODING_STATS.github;
  }
}

async function fetchCodeforcesStats(
  handle: string
): Promise<CodingStats["codeforces"]> {
  try {
    const res = await fetch(
      `https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      }
    );
    if (!res.ok) return SEED_CODING_STATS.codeforces;

    const data = (await res.json()) as {
      status?: string;
      result?: { rating?: number; maxRating?: number; rank?: string }[];
    };

    const info = data.result?.[0];
    if (data.status !== "OK" || !info) return SEED_CODING_STATS.codeforces;

    return {
      handle,
      rating: info.rating ?? SEED_CODING_STATS.codeforces.rating,
      maxRating: info.maxRating ?? SEED_CODING_STATS.codeforces.maxRating,
      rank: info.rank ?? SEED_CODING_STATS.codeforces.rank,
      source: "live",
    };
  } catch {
    return SEED_CODING_STATS.codeforces;
  }
}

async function fetchLeetCodeStats(
  username: string
): Promise<CodingStats["leetcode"]> {
  try {
    const query = `
      query userProblemsSolved($username: String!) {
        matchedUser(username: $username) {
          profile {
            ranking
          }
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
            }
          }
        }
      }
    `;

    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3500),
    });
    if (!res.ok) return SEED_CODING_STATS.leetcode;

    const json = (await res.json()) as {
      data?: {
        matchedUser?: {
          profile?: { ranking?: number };
          submitStatsGlobal?: {
            acSubmissionNum?: { difficulty: string; count: number }[];
          };
        } | null;
      };
    };

    const user = json.data?.matchedUser;
    const stats = user?.submitStatsGlobal?.acSubmissionNum;
    if (!user || !stats) return SEED_CODING_STATS.leetcode;

    const getCount = (diff: string) =>
      stats.find((s) => s.difficulty === diff)?.count ?? 0;

    return {
      username,
      solved: getCount("All"),
      easy: getCount("Easy"),
      medium: getCount("Medium"),
      hard: getCount("Hard"),
      ranking: user.profile?.ranking ?? SEED_CODING_STATS.leetcode.ranking,
      source: "live",
    };
  } catch {
    return SEED_CODING_STATS.leetcode;
  }
}

export async function getCodingStats(): Promise<CodingStats> {
  const ghUser = process.env.GITHUB_USERNAME || SEED_CODING_STATS.github.username;
  const lcUser =
    process.env.LEETCODE_USERNAME || SEED_CODING_STATS.leetcode.username;
  const cfHandle =
    process.env.CODEFORCES_HANDLE || SEED_CODING_STATS.codeforces.handle;
  const ccHandle =
    process.env.CODECHEF_HANDLE || SEED_CODING_STATS.codechef.handle;

  const [github, leetcode, codeforces] = await Promise.all([
    fetchGitHubStats(ghUser),
    fetchLeetCodeStats(lcUser),
    fetchCodeforcesStats(cfHandle),
  ]);

  return {
    github,
    leetcode,
    codeforces,
    codechef: {
      ...SEED_CODING_STATS.codechef,
      handle: ccHandle,
    },
  };
}
