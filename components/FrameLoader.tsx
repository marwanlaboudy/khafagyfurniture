"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import "./FrameLoader.css";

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

  const preloadFrames = useCallback(async () => {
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

      await new Promise((r) => setTimeout(r, 150));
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
      <h1 className="fl-title">FIRST-EB</h1>

      <div className="fl-bar-wrap" aria-hidden="true">
        <div className="fl-bar" style={{ width: `${progress}%` }} />
      </div>

      <p className="fl-pct" aria-live="polite">
        {progress}%
      </p>
    </motion.div>
  );
}
