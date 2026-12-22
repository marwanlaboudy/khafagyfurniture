"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import "./FrameLoader.css";

// Minimum time for the hand-drawn logo to finish, so it is visible even when frames are cached
const DRAW_DURATION = 2800;
const HOLD_AFTER_DRAW = 700;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const arcPath = (cx: number, cy: number, r: number) => {
  const d = r * Math.SQRT1_2;
  return `M ${cx - d} ${cy - d} A ${r} ${r} 0 0 1 ${cx + d} ${cy - d}`;
};

function HandDrawnLogo({ drawn }: { drawn: number }) {
  const seg = (a: number, b: number) => clamp01((drawn - a) / (b - a));
  const done = drawn >= 0.995;

  const stroke = {
    fill: "none",
    stroke: "url(#flGold)",
    strokeWidth: 8,
    strokeLinecap: "butt" as const,
    strokeLinejoin: "miter" as const,
  };

  const p = (v: number) => ({
    strokeDasharray: "1 1",
    strokeDashoffset: 1 - v,
    opacity: v > 0 ? 1 : 0,
  });

  const windows: Array<[number, number, number]> = [
    [158, 112, 0.5],
    [172, 112, 0.53],
    [158, 126, 0.56],
    [172, 126, 0.59],
  ];

  return (
    <motion.svg
      viewBox="0 0 300 205"
      className="fl-logo"
      aria-hidden="true"
      animate={{
        filter: done
          ? "drop-shadow(0 0 18px rgba(223,153,38,0.55))"
          : "drop-shadow(0 0 0px rgba(223,153,38,0))",
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <defs>
        <linearGradient id="flGold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="300" y2="205">
          <stop offset="0%" stopColor="#f7d896" />
          <stop offset="50%" stopColor="#dc9d48" />
          <stop offset="100%" stopColor="#a96c2a" />
        </linearGradient>
      </defs>

      {/* 1. House outline: left wall, roof, right wall */}
      <path
        pathLength={1}
        d="M20 194 L20 100 L130 25 L215 85 L215 150 L178 187"
        {...stroke}
        style={p(seg(0, 0.28))}
      />

      {/* 2. The F: outer stem + top bar */}
      <path pathLength={1} d="M46 194 L46 100 L150 100" {...stroke} style={p(seg(0.24, 0.42))} />
      {/* 3. The F: inner stem + middle bar */}
      <path pathLength={1} d="M76 194 L76 138 L132 138" {...stroke} style={p(seg(0.38, 0.5))} />

      {/* 4. Window panes */}
      {windows.map(([x, y, start]) => {
        const v = seg(start, start + 0.05);
        return (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={10}
            height={10}
            fill="#f6d48f"
            style={{
              opacity: v,
              transform: `scale(${0.4 + v * 0.6})`,
              transformOrigin: `${x + 5}px ${y + 5}px`,
            }}
          />
        );
      })}

      {/* 5. Base line */}
      <path pathLength={1} d="M108 190 L256 190" {...stroke} style={p(seg(0.6, 0.7))} />

      {/* 6. Circuit traces + terminals */}
      <path pathLength={1} d="M205 190 L255 140 L255 112" {...stroke} strokeWidth={6} style={p(seg(0.68, 0.78))} />
      <path pathLength={1} d="M228 190 L276 142" {...stroke} strokeWidth={6} style={p(seg(0.71, 0.8))} />
      <path pathLength={1} d="M252 190 L271 171" {...stroke} strokeWidth={6} style={p(seg(0.74, 0.82))} />
      <circle pathLength={1} cx={255} cy={105} r={6} {...stroke} strokeWidth={4.5} style={p(seg(0.78, 0.84))} />
      <circle pathLength={1} cx={280} cy={138} r={6} {...stroke} strokeWidth={4.5} style={p(seg(0.8, 0.86))} />
      <circle pathLength={1} cx={275} cy={167} r={6} {...stroke} strokeWidth={4.5} style={p(seg(0.82, 0.88))} />

      {/* 7. Antenna + smart-home Wi-Fi signal */}
      <path pathLength={1} d="M232 150 L232 67" {...stroke} strokeWidth={6} style={p(seg(0.82, 0.88))} />
      <circle cx={232} cy={60} r={7} fill="#f1e7d8" style={{ opacity: seg(0.87, 0.9) }} />
      {[14, 26, 38].map((r, i) => (
        <path
          key={r}
          pathLength={1}
          d={arcPath(232, 60, r)}
          fill="none"
          stroke="#f1e7d8"
          strokeWidth={7}
          strokeLinecap="butt"
          style={p(seg(0.89 + i * 0.035, 0.93 + i * 0.035))}
        />
      ))}
    </motion.svg>
  );
}

interface FrameLoaderProps {
  frameCount?: number;
  startFrame?: number;
  endFrame?: number;
  onComplete: () => void;
}

export default function FrameLoader({
  frameCount = 146,
  startFrame = 1,
  endFrame = 146,
  onComplete,
}: FrameLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [drawn, setDrawn] = useState(0);
  const progressRef = useRef(0);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  // Smoothly "draw" the logo: follows real loading progress, but never faster than DRAW_DURATION
  useEffect(() => {
    const start = performance.now();
    let current = 0;
    let raf = 0;
    const tick = (now: number) => {
      const timeCap = clamp01((now - start) / DRAW_DURATION);
      const target = Math.min(progressRef.current / 100, timeCap);
      current += (target - current) * 0.2;
      if (Math.abs(target - current) < 0.002) current = target;
      setDrawn(current);
      if (current < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const preloadFrames = useCallback(async () => {
    const startedAt = performance.now();
    let readyAssets = 0;
    const cacheKey = `__ktcFrameCache_${startFrame}_${endFrame}` as const;
    window.__ktcPreloadStarted = cacheKey;
    if (!Array.isArray(window[cacheKey])) window[cacheKey] = [];
    if (!Array.isArray(window.__ktcFrameCache)) window.__ktcFrameCache = [];

    const cacheArr = window[cacheKey]!;

    let safetyFired = false;
    const safetyTimer = setTimeout(() => {
      safetyFired = true;
      setProgress(100);
      window.dispatchEvent(new CustomEvent("ktc:framesFullyReady"));
      setFadeOut(true);
      setTimeout(() => {
        document.body.classList.remove("frames-loading");
        onComplete();
      }, 500);
    }, 20000);

    const isMobilePortrait =
      typeof window !== "undefined" &&
      window.innerWidth < 768 &&
      window.innerHeight > window.innerWidth;
    const baseDir = isMobilePortrait
      ? "/assets/scroll-animation-mobile"
      : "/assets/scroll-animation";

    const frameUrls = Array.from({ length: frameCount }, (_, i) => {
      const frameNumber = Math.min(startFrame + i, endFrame);
      const frameLabel = String(frameNumber).padStart(4, "0");
      return `${baseDir}/frame-${frameLabel}.webp`;
    });

    const promises = frameUrls.map((src, i) => {
      return new Promise<void>((resolve) => {
        const existing = cacheArr[i] || window.__ktcFrameCache?.[i];
        if (existing instanceof HTMLImageElement && existing.complete && existing.naturalWidth > 0) {
          readyAssets += 1;
          setProgress(Math.round((readyAssets / frameCount) * 100));
          resolve();
          return;
        }

        let settled = false;
        const markComplete = () => {
          if (settled) return;
          settled = true;
          readyAssets += 1;
          setProgress(Math.round((readyAssets / frameCount) * 100));
          resolve();
        };

        const img = new window.Image();

        const onAssetLoaded = async () => {
          if (settled) return;
          cacheArr[i] = img;
          if (window.__ktcFrameCache) {
            window.__ktcFrameCache[i] = img;
          }
          if (img.decode) {
            try {
              await Promise.race([
                img.decode(),
                new Promise((r) => setTimeout(r, 600)),
              ]);
            } catch {
              // ignore decode errors on already-loaded frames
            }
          }
          markComplete();
        };

        let retried = false;
        img.onerror = () => {
          if (!retried) {
            retried = true;
            setTimeout(() => {
              img.src = src;
            }, 300);
          } else {
            markComplete();
          }
        };

        img.onload = onAssetLoaded;
        img.src = src;

        if (img.complete && img.naturalWidth > 0) {
          onAssetLoaded();
        }
      });
    });

    try {
      await Promise.all(promises);
      clearTimeout(safetyTimer);
      if (safetyFired) return;

      setProgress(100);
      window.dispatchEvent(new CustomEvent("ktc:framesFullyReady"));

      const remaining = DRAW_DURATION + HOLD_AFTER_DRAW - (performance.now() - startedAt);
      await new Promise((r) => setTimeout(r, Math.max(150, remaining)));
      setFadeOut(true);

      await new Promise((r) => setTimeout(r, 500));
      document.body.classList.remove("frames-loading");
      onComplete();
    } catch {
      clearTimeout(safetyTimer);
      document.body.classList.remove("frames-loading");
      onComplete();
    }
  }, [frameCount, startFrame, endFrame, onComplete]);

  useEffect(() => {
    document.body.classList.add("frames-loading");
    preloadFrames().finally(() => {
      document.body.classList.remove("frames-loading");
    });

    return () => {
      document.body.classList.remove("frames-loading");
    };
  }, [preloadFrames]);

  return (
    <motion.div
      className="fl-overlay"
      initial={{ opacity: 1 }}
      animate={{ opacity: fadeOut ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      style={{ pointerEvents: fadeOut ? "none" : "auto" }}
      aria-label="Loading FIRST-EB"
      role="status"
    >
      <HandDrawnLogo drawn={drawn} />

      <p className="fl-pct" aria-live="polite">
        {Math.round(drawn * 100)}%
      </p>
    </motion.div>
  );
}
