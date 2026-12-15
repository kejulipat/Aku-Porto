"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { portfolioData } from "@/data/portfolio";
import { sanitizeAudioSrc } from "@/lib/security";

const BAR_COUNT = 7;
const REST_LEVELS = [0.38, 0.56, 0.72, 0.5, 0.68, 0.44, 0.34];
const BAND_EDGES_HZ = [60, 140, 290, 600, 1250, 2600, 5200, 10000];

// Keyed by HTMLAudioElement so Strict Mode remounts reuse the bound source/context safely.
const audioGraphCache = new WeakMap();

function buildBinRanges(sampleRate, fftSize, binCount) {
  const hzPerBin = sampleRate / fftSize;
  const ranges = [];
  for (let i = 0; i < BAR_COUNT; i += 1) {
    const start = Math.max(1, Math.floor(BAND_EDGES_HZ[i] / hzPerBin));
    const end = Math.min(
      binCount,
      Math.max(start + 1, Math.ceil(BAND_EDGES_HZ[i + 1] / hzPerBin))
    );
    ranges.push([start, end]);
  }
  return ranges;
}

const DEFAULT_VOLUME = 0.25;

function resolveTargetVolume(music) {
  const raw = music?.volume;
  if (typeof raw !== "number" || !Number.isFinite(raw)) {
    return DEFAULT_VOLUME;
  }
  return Math.min(1, Math.max(0.05, raw));
}

function wireAudioGraph(audioEl, ctx, targetVolume) {
  const source = ctx.createMediaElementSource(audioEl);
  const analyser = ctx.createAnalyser();
  const gain = ctx.createGain();

  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.78;
  analyser.minDecibels = -85;
  analyser.maxDecibels = -15;

  // Keep analyser upstream of gain so FFT bars stay lively even at low speaker volume.
  audioEl.volume = 1;
  gain.gain.setValueAtTime(targetVolume, ctx.currentTime);

  source.connect(analyser);
  analyser.connect(gain);
  gain.connect(ctx.destination);

  const freqData = new Uint8Array(analyser.frequencyBinCount);
  const binRanges = buildBinRanges(
    ctx.sampleRate,
    analyser.fftSize,
    analyser.frequencyBinCount
  );

  const graph = { ctx, source, analyser, gain, freqData, binRanges };
  audioGraphCache.set(audioEl, graph);
  return graph;
}

function getOrCreateAudioGraph(audioEl, targetVolume) {
  const cached = audioGraphCache.get(audioEl);
  if (cached) {
    audioEl.volume = 1;
    return cached;
  }

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  return wireAudioGraph(audioEl, ctx, targetVolume);
}

function computeFallbackBeatTarget(barIndex, nowMs) {
  // ~94 BPM boom-bap groove fallback when browser starts playback muted before first gesture
  const t = nowMs / 1000;
  const beatOmega = Math.PI * 2 * (94 / 60);

  if (barIndex <= 1) {
    const kick = Math.pow(0.5 + 0.5 * Math.sin(t * beatOmega - barIndex * 0.35), 2.6);
    const sub = 0.5 + 0.5 * Math.sin(t * beatOmega * 0.5 + barIndex);
    return 0.24 + 0.68 * (0.72 * kick + 0.28 * sub);
  }

  if (barIndex <= 4) {
    const snare = Math.pow(
      0.5 + 0.5 * Math.sin(t * beatOmega - Math.PI + (barIndex - 2) * 0.55),
      2.2
    );
    const chord = 0.5 + 0.5 * Math.cos(t * 2.3 + barIndex * 0.9);
    return 0.22 + 0.64 * (0.62 * snare + 0.38 * chord);
  }

  const hat = 0.5 + 0.5 * Math.sin(t * beatOmega * 2 + barIndex * 1.4);
  const shimmer = 0.5 + 0.5 * Math.cos(t * 7.1 + barIndex * 1.9);
  return 0.2 + 0.56 * (0.55 * hat + 0.45 * shimmer);
}

/**
 * Compact navbar audio track toggle with a 7-bar real-time Web Audio visualizer.
 */
export function NavbarAudioVisualizer({ isCompact = false }) {
  const music = portfolioData.music;
  const safeAudioSrc = sanitizeAudioSrc(music?.src);
  const targetVolume = resolveTargetVolume(music);
  const [isPlaying, setIsPlaying] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const audioRef = useRef(null);
  const barRefs = useRef([]);
  const currentLevelsRef = useRef([...REST_LEVELS]);
  const pauseTimeoutRef = useRef(0);
  const playbackEpochRef = useRef(0);

  useEffect(() => {
    const applyBarTransform = (index, value) => {
      const el = barRefs.current[index];
      if (el) {
        el.style.transform = `scaleY(${value.toFixed(3)})`;
      }
    };

    if (prefersReducedMotion) {
      for (let i = 0; i < BAR_COUNT; i += 1) {
        currentLevelsRef.current[i] = REST_LEVELS[i];
        applyBarTransform(i, REST_LEVELS[i]);
      }
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tickPlaying = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const audio = audioRef.current;
      const graph = audio ? audioGraphCache.get(audio) : null;
      const useLiveFft =
        graph &&
        graph.ctx.state === "running" &&
        audio &&
        !audio.muted &&
        !audio.paused;

      if (useLiveFft) {
        graph.analyser.getByteFrequencyData(graph.freqData);

        for (let i = 0; i < BAR_COUNT; i += 1) {
          const [start, end] = graph.binRanges[i];
          let max = 0;
          let sum = 0;

          for (let bin = start; bin < end; bin += 1) {
            const val = graph.freqData[bin];
            if (val > max) max = val;
            sum += val;
          }

          const avg = sum / (end - start);
          const raw = (0.65 * max + 0.35 * avg) / 255;
          const boosted = Math.min(1, raw * (1 + i * 0.07));
          const target = 0.16 + boosted * 0.84;

          const cur = currentLevelsRef.current[i];
          const k = target > cur ? 24 : 12;
          const next = cur + (target - cur) * (1 - Math.exp(-dt * k));

          currentLevelsRef.current[i] = next;
          applyBarTransform(i, next);
        }
      } else {
        for (let i = 0; i < BAR_COUNT; i += 1) {
          const target = computeFallbackBeatTarget(i, now);
          const cur = currentLevelsRef.current[i];
          const k = target > cur ? 20 : 12;
          const next = cur + (target - cur) * (1 - Math.exp(-dt * k));

          currentLevelsRef.current[i] = next;
          applyBarTransform(i, next);
        }
      }

      rafId = window.requestAnimationFrame(tickPlaying);
    };

    const tickDecay = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      let maxDelta = 0;
      const factor = 1 - Math.exp(-dt * 12);

      for (let i = 0; i < BAR_COUNT; i += 1) {
        const cur = currentLevelsRef.current[i];
        const target = REST_LEVELS[i];
        const delta = Math.abs(target - cur);

        if (delta < 0.005) {
          currentLevelsRef.current[i] = target;
          applyBarTransform(i, target);
        } else {
          const next = cur + (target - cur) * factor;
          currentLevelsRef.current[i] = next;
          applyBarTransform(i, next);
          if (delta > maxDelta) maxDelta = delta;
        }
      }

      if (maxDelta >= 0.005) {
        rafId = window.requestAnimationFrame(tickDecay);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (rafId || document.hidden) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(isPlaying ? tickPlaying : tickDecay);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isPlaying) {
        startLoop();
      }
    };

    startLoop();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopLoop();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isPlaying, prefersReducedMotion]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (pauseTimeoutRef.current) {
        window.clearTimeout(pauseTimeoutRef.current);
        pauseTimeoutRef.current = 0;
      }
      // Defer check so React Strict Mode remounts do not abort in-flight autoplay on the connected <audio>.
      window.queueMicrotask(() => {
        if (audio && !audio.isConnected && !audio.paused) {
          audio.pause();
        }
      });
    };
  }, []);

  if (!music?.enabled || !safeAudioSrc) {
    return null;
  }

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (pauseTimeoutRef.current) {
      window.clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = 0;
    }

    if (!isPlaying) {
      const epoch = (playbackEpochRef.current += 1);

      try {
        audio.muted = false;
        const graph = getOrCreateAudioGraph(audio, targetVolume);
        audio.volume = graph ? 1 : targetVolume;
        const resumePromise =
          graph && graph.ctx.state === "suspended"
            ? graph.ctx.resume()
            : Promise.resolve();

        if (graph) {
          const now = graph.ctx.currentTime;
          graph.gain.gain.cancelScheduledValues(now);
          graph.gain.gain.setValueAtTime(
            Math.min(0.02, targetVolume * 0.15),
            now
          );
          graph.gain.gain.linearRampToValueAtTime(targetVolume, now + 0.25);
        }

        const playPromise = audio.paused ? audio.play() : Promise.resolve();
        await Promise.all([resumePromise, playPromise]);

        if (epoch === playbackEpochRef.current) {
          setIsPlaying(true);
        } else {
          audio.pause();
        }
      } catch {
        if (epoch === playbackEpochRef.current) {
          setIsPlaying(false);
        }
      }
    } else {
      playbackEpochRef.current += 1;
      setIsPlaying(false);

      const graph = audioGraphCache.get(audio);
      if (graph) {
        const now = graph.ctx.currentTime;
        graph.gain.gain.cancelScheduledValues(now);
        graph.gain.gain.setValueAtTime(
          Math.max(graph.gain.gain.value, 0.001),
          now
        );
        graph.gain.gain.linearRampToValueAtTime(0.001, now + 0.22);

        pauseTimeoutRef.current = window.setTimeout(() => {
          audio.pause();
          pauseTimeoutRef.current = 0;
        }, 230);
      } else {
        audio.pause();
      }
    }
  };

  const label = isPlaying
    ? `Pause ${music.title} by ${music.artist}`
    : `Play ${music.title} by ${music.artist}`;

  const tooltip = isPlaying
    ? `Pause: ${music.title} — ${music.artist}`
    : `Play: ${music.title} — ${music.artist}`;

  return (
    <>
      <audio
        ref={audioRef}
        src={safeAudioSrc}
        preload="none"
        loop
        onError={() => setIsPlaying(false)}
      />
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isPlaying}
        aria-label={label}
        title={tooltip}
        className={`group min-w-0 cursor-pointer items-center gap-2.5 rounded-md py-1 text-left transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
          isCompact ? "flex md:hidden lg:flex" : "flex"
        }`}
      >
        <span className="flex min-w-0 flex-col leading-tight">
          <span className="max-w-[92px] truncate text-[12px] font-medium text-[var(--fg)] sm:max-w-[140px]">
            {music.title}
          </span>
          <span className="max-w-[92px] truncate font-mono text-[10.5px] text-[var(--fg-muted)] sm:max-w-[140px]">
            {music.artist}
          </span>
        </span>

        <span
          aria-hidden="true"
          className="inline-flex h-5 shrink-0 items-end gap-[2.5px]"
        >
          {REST_LEVELS.map((level, index) => (
            <span
              key={index}
              ref={(el) => {
                barRefs.current[index] = el;
              }}
              style={{ transform: `scaleY(${level})` }}
              className={`h-full w-[2.5px] origin-bottom rounded-full transition-colors duration-200 ${
                isPlaying
                  ? "bg-[var(--accent)]"
                  : "bg-[var(--border-strong)] group-hover:bg-[var(--accent)]"
              }`}
            />
          ))}
        </span>
      </button>
    </>
  );
}
