const GITHUB_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/;
const AUDIO_PATH_RE = /^\/audio\/[a-zA-Z0-9._-]+$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Validate GitHub username syntax (1-39 alphanumeric chars or single hyphens).
 */
export function isValidGitHubUsername(username) {
  return (
    typeof username === "string" &&
    GITHUB_USERNAME_RE.test(username) &&
    !username.includes("--")
  );
}

/**
 * Sanitize external URLs to allow only safe https: (and optionally mailto:) links.
 */
export function sanitizeExternalUrl(rawUrl, { allowMailto = false } = {}) {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || CONTROL_CHARS_RE.test(trimmed) || trimmed.startsWith("//")) {
    return null;
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol === "https:") {
    return parsed.toString();
  }

  if (allowMailto && parsed.protocol === "mailto:") {
    const recipient = parsed.pathname.trim();
    if (!recipient || /\s/.test(recipient) || CONTROL_CHARS_RE.test(recipient)) {
      return null;
    }
    return parsed.toString();
  }

  return null;
}

/**
 * Validate same-origin audio asset paths under /audio/ without traversal or queries.
 */
export function sanitizeAudioSrc(src) {
  if (typeof src !== "string") return null;
  const trimmed = src.trim();
  if (!trimmed || trimmed.includes("..") || !AUDIO_PATH_RE.test(trimmed)) {
    return null;
  }
  return trimmed;
}

/**
 * Normalize and bound contribution calendar entries received from external APIs.
 */
export function sanitizeContributionEntries(rawEntries, maxEntries = 400) {
  if (!Array.isArray(rawEntries)) return [];
  const cap =
    typeof maxEntries === "number" && maxEntries > 0
      ? Math.floor(maxEntries)
      : 400;

  const sanitized = [];
  const limit = Math.min(rawEntries.length, cap);

  for (let i = 0; i < limit; i += 1) {
    const item = rawEntries[i];
    if (!item || typeof item !== "object") continue;

    const date = typeof item.date === "string" ? item.date.trim() : "";
    if (!ISO_DATE_RE.test(date)) continue;

    const rawCount =
      typeof item.count === "number" && Number.isFinite(item.count)
        ? Math.floor(item.count)
        : 0;
    const count = Math.min(10000, Math.max(0, rawCount));

    const rawLevel =
      typeof item.level === "number" && Number.isFinite(item.level)
        ? Math.floor(item.level)
        : 0;
    const level = Math.min(4, Math.max(0, rawLevel));

    sanitized.push({ date, count, level });
  }

  return sanitized;
}
