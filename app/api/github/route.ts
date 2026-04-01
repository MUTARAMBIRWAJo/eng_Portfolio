import { NextResponse } from "next/server";

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  topics: string[];
}

export async function GET() {
  try {
    const response = await fetch(
      "https://api.github.com/users/MUTARAMBIRWAJo/repos?sort=updated&per_page=10",
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          // Add GITHUB_TOKEN env var to avoid rate limiting
          ...(process.env.GITHUB_TOKEN && {
            Authorization: `token ${process.env.GITHUB_TOKEN}`,
          }),
        },
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`);
    }

    const repos: GitHubRepo[] = await response.json();

    // Filter out forked/meta repos and shape the data
    const filtered = repos
      .filter((r) => !r.name.includes(".github"))
      .slice(0, 8);

    return NextResponse.json({ repos: filtered, cached: false });
  } catch (error) {
    console.error("GitHub fetch error:", error);
    return NextResponse.json({ repos: [], error: "Failed to fetch GitHub data" }, { status: 200 });
  }
}
