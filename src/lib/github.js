import {
  isValidGitHubUsername,
  sanitizeContributionEntries,
  sanitizeExternalUrl,
} from "./security.js";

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

function emptyContributionsResult() {
  return {
    total: 0,
    contributions: [],
    currentStreak: 0,
    longestStreak: 0,
    activeDays: 0,
    ok: false,
  };
}

function emptyProfileResult(fallbackUrl) {
  return {
    publicRepos: null,
    followers: null,
    avatarUrl: null,
    htmlUrl: fallbackUrl,
    ok: false,
  };
}

/**
 * Fetch last 12 months of GitHub contributions (cached for 1 hour on server).
 */
export async function getGitHubContributions(username) {
  if (!isValidGitHubUsername(username)) {
    return emptyContributionsResult();
  }

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!res.ok) {
      return emptyContributionsResult();
    }

    const data = await res.json();
    const contributions = sanitizeContributionEntries(data?.contributions);

    const totalFromApi =
      typeof data?.total?.lastYear === "number" &&
      Number.isFinite(data.total.lastYear)
        ? Math.max(0, Math.floor(data.total.lastYear))
        : null;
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
    return emptyContributionsResult();
  }
}

/**
 * Fetch public GitHub profile summary (cached for 1 hour on server).
 */
export async function getGitHubProfile(username) {
  if (!isValidGitHubUsername(username)) {
    return emptyProfileResult("https://github.com");
  }

  const fallbackHtmlUrl = `https://github.com/${encodeURIComponent(username)}`;

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "portoweb-portfolio",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(6000),
      }
    );

    if (!res.ok) {
      return emptyProfileResult(fallbackHtmlUrl);
    }

    const data = await res.json();
    const publicRepos =
      typeof data?.public_repos === "number" &&
      Number.isFinite(data.public_repos)
        ? Math.max(0, Math.floor(data.public_repos))
        : null;
    const followers =
      typeof data?.followers === "number" && Number.isFinite(data.followers)
        ? Math.max(0, Math.floor(data.followers))
        : null;

    return {
      publicRepos,
      followers,
      avatarUrl: sanitizeExternalUrl(data?.avatar_url),
      htmlUrl: sanitizeExternalUrl(data?.html_url) ?? fallbackHtmlUrl,
      ok: true,
    };
  } catch {
    return emptyProfileResult(fallbackHtmlUrl);
  }
}
