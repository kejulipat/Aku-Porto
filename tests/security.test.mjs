import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import nextConfig from "../next.config.mjs";
import { getGitHubContributions, getGitHubProfile } from "../src/lib/github.js";
import {
  isValidGitHubUsername,
  sanitizeAudioSrc,
  sanitizeContributionEntries,
  sanitizeExternalUrl,
} from "../src/lib/security.js";

function collectSourceFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectSourceFiles(fullPath));
    } else if (entry.isFile() && /\.(js|jsx|mjs)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
  return files;
}

test("isValidGitHubUsername accepts valid usernames and rejects injection payloads", () => {
  assert.equal(isValidGitHubUsername("kejulipat"), true);
  assert.equal(isValidGitHubUsername("octo-cat1"), true);
  assert.equal(isValidGitHubUsername("a"), true);

  assert.equal(isValidGitHubUsername(""), false);
  assert.equal(isValidGitHubUsername(null), false);
  assert.equal(isValidGitHubUsername("-leading"), false);
  assert.equal(isValidGitHubUsername("trailing-"), false);
  assert.equal(isValidGitHubUsername("double--dash"), false);
  assert.equal(isValidGitHubUsername("user/../../etc"), false);
  assert.equal(isValidGitHubUsername("user?admin=1"), false);
  assert.equal(isValidGitHubUsername("a".repeat(40)), false);
});

test("sanitizeExternalUrl allows only safe https (and optional mailto) URLs", () => {
  assert.equal(
    sanitizeExternalUrl("https://github.com/kejulipat"),
    "https://github.com/kejulipat"
  );
  assert.equal(
    sanitizeExternalUrl("  https://sman3kotaserang.vercel.app  "),
    "https://sman3kotaserang.vercel.app/"
  );

  // Dangerous / non-HTTPS schemes rejected
  assert.equal(sanitizeExternalUrl("javascript:alert(1)"), null);
  assert.equal(sanitizeExternalUrl("JAVASCRIPT:alert(1)"), null);
  assert.equal(sanitizeExternalUrl("data:text/html,<script>alert(1)</script>"), null);
  assert.equal(sanitizeExternalUrl("vbscript:msgbox(1)"), null);
  assert.equal(sanitizeExternalUrl("http://example.com"), null);
  assert.equal(sanitizeExternalUrl("//evil.example.com"), null);
  assert.equal(sanitizeExternalUrl("https://example.com\nX-Injected: 1"), null);

  // mailto allowed only when opted in
  assert.equal(sanitizeExternalUrl("mailto:user@example.com"), null);
  assert.equal(
    sanitizeExternalUrl("mailto:user@example.com", { allowMailto: true }),
    "mailto:user@example.com"
  );
  assert.equal(
    sanitizeExternalUrl("mailto:   ", { allowMailto: true }),
    null
  );
});

test("sanitizeAudioSrc permits only safe same-origin /audio/ files", () => {
  assert.equal(sanitizeAudioSrc("/audio/doomsday.mp3"), "/audio/doomsday.mp3");
  assert.equal(sanitizeAudioSrc("  /audio/track_01.ogg "), "/audio/track_01.ogg");

  assert.equal(sanitizeAudioSrc("/audio/../secret.mp3"), null);
  assert.equal(sanitizeAudioSrc("/audio/nested/track.mp3"), null);
  assert.equal(sanitizeAudioSrc("https://evil.example.com/a.mp3"), null);
  assert.equal(sanitizeAudioSrc("/audio/track.mp3?x=1"), null);
  assert.equal(sanitizeAudioSrc("javascript:alert(1)"), null);
});

test("sanitizeContributionEntries bounds length, validates dates, and clamps counts/levels", () => {
  const input = [
    { date: "2026-12-09", count: 7, level: 3 },
    { date: "not-a-date", count: 5, level: 2 },
    { date: "2026-12-08", count: -10, level: 99 },
    { date: "2026-12-07", count: 999999, level: -4 },
    null,
  ];

  const result = sanitizeContributionEntries(input, 3);
  assert.deepEqual(result, [
    { date: "2026-12-09", count: 7, level: 3 },
    { date: "2026-12-08", count: 0, level: 4 },
  ]);

  const huge = Array.from({ length: 600 }, (_, i) => ({
    date: "2026-01-01",
    count: i,
    level: 1,
  }));
  assert.equal(sanitizeContributionEntries(huge).length, 400);
});

test("getGitHubContributions and getGitHubProfile reject invalid usernames without fetching", async () => {
  const originalFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = async () => {
    fetchCalled = true;
    throw new Error("Should not fetch for invalid username");
  };

  try {
    const contrib = await getGitHubContributions("../evil");
    assert.equal(contrib.ok, false);
    assert.equal(contrib.total, 0);
    assert.deepEqual(contrib.contributions, []);

    const profile = await getGitHubProfile("bad username");
    assert.equal(profile.ok, false);
    assert.equal(profile.htmlUrl, "https://github.com");
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("getGitHubProfile and getGitHubContributions sanitize malicious upstream payloads", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (String(url).includes("api.github.com")) {
      return new Response(
        JSON.stringify({
          public_repos: 12.8,
          followers: -5,
          avatar_url: "http://insecure.example.com/avatar.png",
          html_url: "javascript:alert(1)",
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({
        total: { lastYear: -20 },
        contributions: [
          { date: "2026-12-08", count: 4, level: 2 },
          { date: "<script>", count: 100, level: 9 },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const profile = await getGitHubProfile("kejulipat");
    assert.equal(profile.ok, true);
    assert.equal(profile.publicRepos, 12);
    assert.equal(profile.followers, 0);
    assert.equal(profile.avatarUrl, null);
    assert.equal(profile.htmlUrl, "https://github.com/kejulipat");

    const contrib = await getGitHubContributions("kejulipat");
    assert.equal(contrib.ok, true);
    assert.equal(contrib.total, 0);
    assert.deepEqual(contrib.contributions, [
      { date: "2026-12-08", count: 4, level: 2 },
    ]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("next.config.mjs enforces poweredByHeader: false and required security headers", async () => {
  assert.equal(nextConfig.poweredByHeader, false);
  const headerRules = await nextConfig.headers();
  const globalRule = headerRules.find((rule) => rule.source === "/(.*)");
  assert.ok(globalRule, "Global /(.*) header rule must exist");

  const headerMap = Object.fromEntries(
    globalRule.headers.map((entry) => [entry.key, entry.value])
  );

  assert.equal(headerMap["X-Content-Type-Options"], "nosniff");
  assert.equal(headerMap["X-Frame-Options"], "DENY");
  assert.equal(headerMap["Referrer-Policy"], "strict-origin-when-cross-origin");
  assert.ok(headerMap["Permissions-Policy"]?.includes("camera=()"));
  assert.equal(headerMap["Cross-Origin-Opener-Policy"], "same-origin");
  assert.equal(headerMap["Cross-Origin-Resource-Policy"], "same-origin");

  const csp = headerMap["Content-Security-Policy"] || "";
  for (const directive of [
    "default-src 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ]) {
    assert.ok(csp.includes(directive), `CSP must contain "${directive}"`);
  }
});

test("src files pass static security hygiene checks", () => {
  const srcDir = path.resolve(process.cwd(), "src");
  const files = collectSourceFiles(srcDir);
  assert.ok(files.length > 0);

  for (const filePath of files) {
    const content = fs.readFileSync(filePath, "utf8");
    const relPath = path.relative(process.cwd(), filePath).replaceAll("\\", "/");

    assert.equal(
      /\beval\s*\(/.test(content),
      false,
      `Disallowed eval() in ${relPath}`
    );
    assert.equal(
      /\bnew\s+Function\s*\(/.test(content),
      false,
      `Disallowed new Function() in ${relPath}`
    );
    assert.equal(
      /\.innerHTML\b/.test(content),
      false,
      `Disallowed innerHTML in ${relPath}`
    );
    assert.equal(
      /\.outerHTML\b/.test(content),
      false,
      `Disallowed outerHTML in ${relPath}`
    );

    if (content.includes("dangerouslySetInnerHTML")) {
      assert.equal(
        relPath,
        "src/app/layout.js",
        `Unexpected dangerouslySetInnerHTML in ${relPath}`
      );
      assert.ok(
        content.includes("dangerouslySetInnerHTML={{ __html: themeInitScript }}"),
        "layout.js dangerouslySetInnerHTML must only render static themeInitScript"
      );
    }

    const anchorBlocks = content.match(/<a\b[^>]*>/gs) || [];
    for (const tag of anchorBlocks) {
      if (tag.includes('target="_blank"') || tag.includes("target={")) {
        assert.ok(
          tag.includes("noopener noreferrer"),
          `Anchor with target in ${relPath} must include noopener noreferrer`
        );
      }
    }
  }
});
