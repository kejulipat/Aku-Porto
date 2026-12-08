"use client";

import { useEffect, useRef } from "react";
import { portfolioData } from "@/data/portfolio";

// Iconic Chrome T-Rex pixel bitmaps (20x21)
const DINO_JUMP = [
  "..........########..",
  ".........##########.",
  ".........##.#######.",
  ".........##########.",
  ".........##########.",
  ".........#####......",
  ".........########...",
  "........######......",
  "#......########.....",
  "#.....##########....",
  "##...############...",
  "###.##########..#...",
  "###############.....",
  ".##############.....",
  "..############......",
  "...##########.......",
  "....########........",
  ".....###..###.......",
  ".....##....##.......",
  ".....##....##.......",
  ".....###...###......",
];

const DINO_RUN_A = [
  ...DINO_JUMP.slice(0, 17),
  ".....###..###.......",
  ".....##....###......",
  ".....##.............",
  ".....###............",
];

const DINO_RUN_B = [
  ...DINO_JUMP.slice(0, 17),
  ".....###..###.......",
  ".....###...##.......",
  "...........##.......",
  "...........###......",
];

const CACTUS_SMALL = [
  "....##....",
  "....##....",
  ".#..##....",
  "##..##..#.",
  "##..##..##",
  "##..##..##",
  "######..##",
  ".#####.###",
  "....#####.",
  "....##....",
  "....##....",
  "....##....",
  "....##....",
  "....##....",
];

const CACTUS_TALL = [
  ".....##.....",
  ".....##.....",
  ".##..##.....",
  ".##..##..##.",
  ".##..##..##.",
  ".##..##..##.",
  ".##..##..##.",
  ".######..##.",
  "..#####.###.",
  ".....#####..",
  ".....##.....",
  ".....##.....",
  ".....##.....",
  ".....##.....",
  ".....##.....",
  ".....##.....",
  ".....##.....",
  ".....##.....",
];

const CACTUS_DOUBLE = [
  "....##........##....",
  "....##........##....",
  ".#..##.....#..##....",
  "##..##..#.##..##..#.",
  "##..##..####..##..##",
  "######..########..##",
  ".#####.####.#####.##",
  "....#####.....######",
  "....##........##....",
  "....##........##....",
  "....##........##....",
  "....##........##....",
  "....##........##....",
  "....##........##....",
  "....##........##....",
];

const CACTUS_TYPES = [CACTUS_SMALL, CACTUS_TALL, CACTUS_DOUBLE];

const CLOUD_SPRITE = [
  ".......######.........",
  ".....##########.......",
  "...##############.....",
  ".###################..",
  "######################",
  ".####################.",
];

function drawBitmap(ctx, bitmap, x, y, scale, color) {
  ctx.fillStyle = color;
  for (let row = 0; row < bitmap.length; row += 1) {
    const line = bitmap[row];
    for (let col = 0; col < line.length; col += 1) {
      if (line[col] === "#") {
        ctx.fillRect(
          Math.round(x + col * scale),
          Math.round(y + row * scale),
          Math.ceil(scale),
          Math.ceil(scale)
        );
      }
    }
  }
}

function readThemePalette() {
  const styles = getComputedStyle(document.documentElement);
  const fg = styles.getPropertyValue("--fg").trim() || "#f4f4f5";
  const fgMuted = styles.getPropertyValue("--fg-muted").trim() || "#a1a1aa";
  const fgSubtle = styles.getPropertyValue("--fg-subtle").trim() || "#71717a";
  const borderStrong =
    styles.getPropertyValue("--border-strong").trim() || "#323238";
  return { fg, fgMuted, fgSubtle, borderStrong };
}

export function DinoRunnerBanner({
  highScore = 0,
  speed = portfolioData.heroRunner?.speed ?? 220,
  obstacleGap = portfolioData.heroRunner?.obstacleGap ?? 300,
  jumpHeight = portfolioData.heroRunner?.jumpHeight ?? 54,
  showClouds = portfolioData.heroRunner?.showClouds ?? true,
}) {
  const canvasRef = useRef(null);
  const scoreRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let palette = readThemePalette();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let scale = 2;
    let groundY = 120;

    // Runner state
    let dinoOffsetY = 0; // positive = distance above ground
    let dinoVy = 0;
    let runTimer = 0;
    let runFrame = 0;
    let groundOffset = 0;
    let jumpCount = 0;

    if (scoreRef.current) {
      scoreRef.current.textContent = "00000";
    }

    const obstacles = [];
    const clouds = [];

    const makeGap = () => obstacleGap * (0.85 + Math.random() * 0.45);

    const initWorld = () => {
      obstacles.length = 0;
      const startX = Math.max(width * 0.65, 320);
      let cursor = startX;
      for (let i = 0; i < 6; i += 1) {
        const sprite = CACTUS_TYPES[i % CACTUS_TYPES.length];
        obstacles.push({
          x: cursor,
          sprite,
          w: sprite[0].length * scale,
          h: sprite.length * scale,
        });
        cursor += makeGap();
      }

      clouds.length = 0;
      for (let i = 0; i < 4; i += 1) {
        clouds.push({
          x: i * 260 + 80,
          y: 22 + (i % 3) * 14,
          speedFactor: 0.16 + (i % 2) * 0.06,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      scale = width < 480 ? 1.75 : 2;
      groundY = height - 16;

      if (obstacles.length === 0) {
        initWorld();
      } else {
        for (const obs of obstacles) {
          obs.w = obs.sprite[0].length * scale;
          obs.h = obs.sprite.length * scale;
        }
      }
    };

    const drawFrame = () => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      // 1. Drifting pixel clouds
      if (showClouds) {
        for (const cloud of clouds) {
          drawBitmap(
            ctx,
            CLOUD_SPRITE,
            cloud.x,
            cloud.y,
            Math.max(1.5, scale * 0.75),
            palette.borderStrong
          );
        }
      }

      // 2. Scrolling ground horizon + pixel pebbles
      ctx.fillStyle = palette.borderStrong;
      ctx.fillRect(0, groundY, width, 1);

      const pebbleSpacing = 28;
      const startTile = -Math.floor(groundOffset % pebbleSpacing);
      ctx.fillStyle = palette.fgSubtle;
      for (let gx = startTile, idx = 0; gx < width; gx += pebbleSpacing, idx += 1) {
        const dashW = idx % 3 === 0 ? 6 : 3;
        const dashY = idx % 2 === 0 ? groundY + 4 : groundY + 7;
        ctx.fillRect(Math.round(gx), dashY, dashW, 1.5);
      }

      // 3. Cacti obstacles
      for (const obs of obstacles) {
        if (obs.x > width + 20 || obs.x + obs.w < -20) continue;
        drawBitmap(
          ctx,
          obs.sprite,
          obs.x,
          groundY - obs.h,
          scale,
          palette.fgMuted
        );
      }

      // 4. Pixel T-Rex
      const dinoX = width < 480 ? 28 : 56;
      const dinoW = DINO_JUMP[0].length * scale;
      const dinoH = DINO_JUMP.length * scale;
      const dinoSprite =
        dinoOffsetY > 1
          ? DINO_JUMP
          : runFrame === 0
            ? DINO_RUN_A
            : DINO_RUN_B;

      drawBitmap(
        ctx,
        dinoSprite,
        dinoX,
        groundY - dinoH - dinoOffsetY,
        scale,
        palette.fg
      );

      return { dinoX, dinoW };
    };

    const step = (dt) => {
      const airTime = 0.54;
      const jumpVel = (4 * jumpHeight) / airTime;
      const gravity = (8 * jumpHeight) / (airTime * airTime);

      groundOffset += speed * dt;

      if (showClouds) {
        const cloudW = CLOUD_SPRITE[0].length * scale;
        for (const cloud of clouds) {
          cloud.x -= speed * cloud.speedFactor * dt;
          if (cloud.x < -cloudW - 20) {
            cloud.x = width + 40 + Math.random() * 120;
          }
        }
      }

      // Advance obstacles and recycle off-screen ones
      let furthestRight = 0;
      for (const obs of obstacles) {
        obs.x -= speed * dt;
        if (obs.x + obs.w > furthestRight) {
          furthestRight = obs.x + obs.w;
        }
      }

      for (const obs of obstacles) {
        if (obs.x + obs.w < -24) {
          const nextSprite =
            CACTUS_TYPES[Math.floor(Math.random() * CACTUS_TYPES.length)];
          obs.sprite = nextSprite;
          obs.w = nextSprite[0].length * scale;
          obs.h = nextSprite.length * scale;
          obs.x = Math.max(width + 40, furthestRight + makeGap());
          furthestRight = obs.x + obs.w;
        }
      }

      // Auto-jump before the nearest oncoming obstacle
      const dinoX = width < 480 ? 28 : 56;
      const dinoW = DINO_JUMP[0].length * scale;
      const dinoRight = dinoX + dinoW;
      const triggerLead = speed * (airTime * 0.24);

      if (dinoOffsetY === 0 && dinoVy === 0) {
        for (const obs of obstacles) {
          const distToFront = obs.x - dinoRight;
          if (distToFront <= triggerLead && obs.x + obs.w > dinoX + 8) {
            dinoVy = jumpVel;
            jumpCount += 1;
            if (scoreRef.current) {
              scoreRef.current.textContent = String(jumpCount).padStart(5, "0");
            }
            break;
          }
        }
      }

      // Parabolic vertical motion
      if (dinoOffsetY > 0 || dinoVy > 0) {
        dinoOffsetY += dinoVy * dt;
        dinoVy -= gravity * dt;
        if (dinoOffsetY <= 0) {
          dinoOffsetY = 0;
          dinoVy = 0;
        }
      } else {
        runTimer += dt;
        if (runTimer >= 0.095) {
          runTimer = 0;
          runFrame = runFrame === 0 ? 1 : 0;
        }
      }
    };

    resize();
    drawFrame();

    if (reducedMotion) {
      return;
    }

    let rafId = 0;
    let lastTime = 0;
    let isVisible = true;

    const tick = (now) => {
      if (!isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      step(dt);
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      drawFrame();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = readThemePalette();
      drawFrame();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handleVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [speed, obstacleGap, jumpHeight, showClouds]);

  const formattedHighScore = String(
    Math.max(0, Math.floor(highScore || 0))
  ).padStart(5, "0");

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
      />

      <div
        aria-label={`High score ${highScore} commits, current jump count`}
        title="HI: GitHub Commits (12m) · Score: T-Rex Jumps"
        className="pointer-events-auto absolute top-4 left-5 z-10 inline-flex items-center gap-2.5 rounded-md border border-[var(--border)] bg-[var(--surface)]/85 px-2.5 py-1 backdrop-blur-sm sm:left-8"
      >
        <span className="ruler-mono text-[11px] font-medium tracking-wider text-[var(--fg-subtle)]">
          HI {formattedHighScore}
        </span>
        <span
          ref={scoreRef}
          className="ruler-mono text-[11px] font-semibold tracking-wider text-[var(--accent)]"
        >
          00000
        </span>
      </div>
    </>
  );
}
