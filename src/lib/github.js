/**
 * Compute longest and current contribution streaks from chronological daily entries.
 */
function computeStreaks(contributions) {
  let longestStreak = 0;
  let runningStreak = 0;
  let activeDays = 0;

  for (const day of contributions) {
    if (day.count > 0) {
      activeDays += 1;
      runningStreak += 1;
      if (runningStreak > longestStreak) {
        longestStreak = runningStreak;
      }
    } else {
      runningStreak = 0;
    }
  }

  // Current streak walks backwards from the latest day (allow today to be 0 if yesterday was active)
  let currentStreak = 0;
  if (contributions.length > 0) {
    let idx = contributions.length - 1;
    if (contributions[idx].count === 0) {
      idx -= 1;
    }
    while (idx >= 0 && contributions[idx].count > 0) {
      currentStreak += 1;
      idx -= 1;
    }
  }

  return { activeDays, longestStreak, currentStreak };
}

/**
 * Fetch last 12 months of GitHub contributions (cached for 1 hour on server).
 */
export async function getGitHubContributions(username) {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!res.ok) {
      return {
        total: 0,
        contributions: [],
        currentStreak: 0,
        longestStreak: 0,
        activeDays: 0,
        ok: false,
      };
    }

    const data = await res.json();
    const contributions = Array.isArray(data?.contributions)
      ? data.contributions
      : [];

    const totalFromApi =
      typeof data?.total?.lastYear === "number" ? data.total.lastYear : null;
    const total =
      totalFromApi ??
      contributions.reduce((sum, item) => sum + (item.count || 0), 0);

    const { activeDays, longestStreak, currentStreak } =
      computeStreaks(contributions);

    return {
      total,
      contributions,
      currentStreak,
      longestStreak,
      activeDays,
      ok: contributions.length > 0,
    };
  } catch {
    return {
      total: 0,
      contributions: [],
      currentStreak: 0,
      longestStreak: 0,
      activeDays: 0,
      ok: false,
    };
  }
}

/**
 * Fetch public GitHub profile summary (cached for 1 hour on server).
 */
export async function getGitHubProfile(username) {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(6000),
      }
    );

    if (!res.ok) {
      return {
        publicRepos: null,
        followers: null,
        avatarUrl: null,
        htmlUrl: `https://github.com/${username}`,
        ok: false,
      };
    }

    const data = await res.json();
    return {
      publicRepos:
        typeof data?.public_repos === "number" ? data.public_repos : null,
      followers: typeof data?.followers === "number" ? data.followers : null,
      avatarUrl: typeof data?.avatar_url === "string" ? data.avatar_url : null,
      htmlUrl:
        typeof data?.html_url === "string"
          ? data.html_url
          : `https://github.com/${username}`,
      ok: true,
    };
  } catch {
    return {
      publicRepos: null,
      followers: null,
      avatarUrl: null,
      htmlUrl: `https://github.com/${username}`,
      ok: false,
    };
  }
}
