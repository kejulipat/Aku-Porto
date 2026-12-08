import { GitHubContributionGraph } from "@/components/github-contribution-graph";
import { getGitHubContributions, getGitHubProfile } from "@/lib/github";

export async function GitHubActivity({ username }) {
  const [contribData, profileData] = await Promise.all([
    getGitHubContributions(username),
    getGitHubProfile(username),
  ]);

  return (
    <GitHubContributionGraph
      contributions={contribData.contributions}
      total={contribData.total}
      currentStreak={contribData.currentStreak}
      longestStreak={contribData.longestStreak}
      activeDays={contribData.activeDays}
      username={username}
      publicRepos={profileData.publicRepos}
      ok={contribData.ok}
    />
  );
}

export function GitHubActivitySkeleton() {
  return (
    <div className="px-5 py-6 sm:px-8">
      <div className="mb-4 grid grid-cols-3 divide-x divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
        {[0, 1, 2].map((item) => (
          <div key={item} className="px-4 py-3">
            <div className="h-3 w-20 animate-pulse rounded bg-[var(--surface-muted)]" />
            <div className="mt-2 h-5 w-12 animate-pulse rounded bg-[var(--surface-muted)]" />
          </div>
        ))}
      </div>
      <div className="h-[168px] animate-pulse rounded-lg border border-[var(--border)] bg-[var(--surface)]" />
    </div>
  );
}
