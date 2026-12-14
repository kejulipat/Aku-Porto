"use client";

import {
  ArrowUpRight,
  CalendarDays,
  Flame,
  FolderGit2,
  GitCommitHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_COLORS = [
  "var(--contrib-0)",
  "var(--contrib-1)",
  "var(--contrib-2)",
  "var(--contrib-3)",
  "var(--contrib-4)",
];

function formatContributionDate(dateStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function buildWeeks(contributions) {
  if (!contributions || contributions.length === 0) {
    return { weeks: [], monthMarkers: [] };
  }

  const firstParts = contributions[0].date.split("-").map(Number);
  const firstDayOfWeek = new Date(
    Date.UTC(firstParts[0], firstParts[1] - 1, firstParts[2])
  ).getUTCDay();

  const padded = [
    ...Array.from({ length: firstDayOfWeek }, () => null),
    ...contributions,
  ];

  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    const slice = padded.slice(i, i + 7);
    while (slice.length < 7) slice.push(null);
    weeks.push(slice);
  }

  const monthMarkers = [];
  let lastMonth = -1;

  weeks.forEach((week, weekIdx) => {
    const firstValid = week.find((d) => d !== null);
    if (!firstValid) return;
    const monthIndex = Number(firstValid.date.split("-")[1]) - 1;
    if (monthIndex !== lastMonth) {
      // Avoid crowding two labels in adjacent columns at the very start
      if (
        monthMarkers.length === 0 ||
        weekIdx - monthMarkers[monthMarkers.length - 1].weekIdx >= 3
      ) {
        monthMarkers.push({ weekIdx, label: MONTHS[monthIndex] });
      }
      lastMonth = monthIndex;
    }
  });

  return { weeks, monthMarkers };
}

export function GitHubContributionGraph({
  contributions,
  total,
  currentStreak,
  longestStreak,
  activeDays,
  username,
  publicRepos,
  ok,
}) {
  const [hoveredDay, setHoveredDay] = useState(null);

  const { weeks, monthMarkers } = useMemo(
    () => buildWeeks(contributions),
    [contributions]
  );

  const insights = useMemo(() => {
    if (!contributions || contributions.length === 0) {
      return { avgPerActiveDay: "0.0", peakDay: null };
    }
    let peakDay = null;
    for (const day of contributions) {
      if (!peakDay || day.count > peakDay.count) {
        peakDay = day;
      }
    }
    const avgPerActiveDay =
      activeDays > 0 ? (total / activeDays).toFixed(1) : "0.0";
    return { avgPerActiveDay, peakDay };
  }, [contributions, total, activeDays]);

  if (!ok || contributions.length === 0) {
    return (
      <div className="px-5 py-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-[var(--fg)]">
              GitHub contribution data is temporarily unavailable
            </p>
            <p className="mt-0.5 text-xs text-[var(--fg-muted)]">
              You can view live commit activity directly on GitHub.
            </p>
          </div>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3 py-1.5 font-mono text-xs text-[var(--fg)] transition-colors hover:bg-[var(--surface-hover)]"
          >
            @{username}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    );
  }

  const cellSize = 15;
  const cellGap = 4;
  const step = cellSize + cellGap;

  return (
    <div className="px-5 py-6 sm:px-8 sm:py-8">
      {/* Metrics bar */}
      <div className="mb-4 grid grid-cols-2 divide-x divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)] sm:grid-cols-4 sm:divide-y-0">
        <div className="px-4 py-3 sm:py-4">
          <div className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
            <GitCommitHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Last 12 Months</span>
          </div>
          <p className="mt-1.5 font-mono text-xl font-bold text-[var(--fg)] sm:text-2xl">
            {total.toLocaleString("en-US")}
          </p>
        </div>

        <div className="px-4 py-3 sm:py-4">
          <div className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
            <CalendarDays className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Active Days</span>
          </div>
          <p className="mt-1.5 font-mono text-xl font-bold text-[var(--fg)] sm:text-2xl">
            {activeDays}
          </p>
        </div>

        <div className="px-4 py-3 sm:py-4">
          <div className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
            <Flame className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Longest / Now</span>
          </div>
          <p className="mt-1.5 font-mono text-xl font-bold text-[var(--fg)] sm:text-2xl">
            {longestStreak}d{" "}
            <span className="text-sm font-normal text-[var(--fg-subtle)]">
              / {currentStreak}d
            </span>
          </p>
        </div>

        <div className="px-4 py-3 sm:py-4">
          <div className="flex items-center gap-1.5 text-xs text-[var(--fg-subtle)]">
            <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Public Repos</span>
          </div>
          <p className="mt-1.5 font-mono text-xl font-bold text-[var(--fg)] sm:text-2xl">
            {typeof publicRepos === "number" ? publicRepos : "—"}
          </p>
        </div>
      </div>

      {/* Heatmap card */}
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
        <div className="no-scrollbar overflow-x-auto pb-1">
          <div
            className="mx-auto"
            style={{ width: `${weeks.length * step}px` }}
          >
            {/* Month labels */}
            <div className="relative mb-2 h-4 font-mono text-[10px] text-[var(--fg-subtle)]">
              {monthMarkers.map((m) => (
                <span
                  key={`${m.label}-${m.weekIdx}`}
                  className="absolute top-0"
                  style={{ left: `${m.weekIdx * step}px` }}
                >
                  {m.label}
                </span>
              ))}
            </div>

            {/* 7-row weekly grid */}
            <div
              className="flex"
              style={{ gap: `${cellGap}px` }}
              onMouseLeave={() => setHoveredDay(null)}
            >
              {weeks.map((week, wIdx) => (
                <div
                  key={wIdx}
                  className="flex flex-col"
                  style={{ gap: `${cellGap}px` }}
                >
                  {week.map((day, dIdx) => {
                    if (!day) {
                      return (
                        <span
                          key={`empty-${wIdx}-${dIdx}`}
                          style={{ width: cellSize, height: cellSize }}
                          aria-hidden="true"
                        />
                      );
                    }

                    const level = Math.min(Math.max(day.level || 0, 0), 4);
                    const label = `${day.count} contribution${
                      day.count === 1 ? "" : "s"
                    } on ${formatContributionDate(day.date)}`;

                    return (
                      <button
                        key={day.date}
                        type="button"
                        aria-label={label}
                        onMouseEnter={() => setHoveredDay(day)}
                        onFocus={() => setHoveredDay(day)}
                        onBlur={() => setHoveredDay(null)}
                        style={{
                          width: cellSize,
                          height: cellSize,
                          backgroundColor: LEVEL_COLORS[level],
                        }}
                        className="rounded-[2px] border border-black/5 transition-transform duration-100 hover:scale-125 focus:outline-none focus:ring-1 focus:ring-[var(--fg)] dark:border-white/5"
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer readout & legend */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5 text-xs text-[var(--fg-muted)]">
          <div className="min-h-[1.25rem] font-mono text-xs">
            {hoveredDay ? (
              <span>
                <strong className="font-semibold text-[var(--fg)]">
                  {hoveredDay.count}
                </strong>{" "}
                contribution{hoveredDay.count === 1 ? "" : "s"} on{" "}
                <span className="text-[var(--fg)]">
                  {formatContributionDate(hoveredDay.date)}
                </span>
              </span>
            ) : (
              <span>
                Hover or focus any cell to inspect daily commit activity
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg-subtle)]">
            <span>Less</span>
            {LEVEL_COLORS.map((color, idx) => (
              <span
                key={idx}
                className="inline-block h-2.5 w-2.5 rounded-[2px] border border-black/5 dark:border-white/5"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>

      {/* Activity insights strip */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            Daily Average (Active Days)
          </span>
          <span className="font-mono text-sm font-semibold text-[var(--fg)]">
            {insights.avgPerActiveDay} commits / day
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            Peak Contribution Day
          </span>
          <span className="font-mono text-sm font-semibold text-[var(--accent)]">
            {insights.peakDay
              ? `${insights.peakDay.count} on ${formatContributionDate(
                  insights.peakDay.date
                )}`
              : "—"}
          </span>
        </div>
      </div>
    </div>
  );
}
