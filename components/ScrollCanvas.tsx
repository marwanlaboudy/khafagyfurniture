"use client";

import { useEffect, useRef, useCallback } from "react";

const START_FRAME = 1;
const END_FRAME = 146;
const FRAME_COUNT = END_FRAME - START_FRAME + 1;
const SLOW_START_FRAME = 45;
const SPLIT_PROGRESS = 0.66; // 66% scroll (slower) for frames 1..44, 34% scroll (faster) for frames 45..146

export const getFrameNumberFromProgress = (progress: number) => {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped <= SPLIT_PROGRESS) {
    const t = clamped / SPLIT_PROGRESS;
    const earlyCount = SLOW_START_FRAME - START_FRAME;
    return START_FRAME + Math.floor(t * earlyCount);
  }
  const t = (clamped - SPLIT_PROGRESS) / (1 - SPLIT_PROGRESS);
  const lateCount = END_FRAME - SLOW_START_FRAME;
  return SLOW_START_FRAME + Math.floor(t * lateCount);
};

export const getEffectiveMaxScroll = () => {
  if (typeof window === "undefined") return 1;
  const spacer = document.querySelector("[data-animation-spacer]");
  if (spacer instanceof HTMLElement && spacer.offsetHeight > window.innerHeight) {
    return spacer.offsetHeight - window.innerHeight;
  }
  return Math.max(window.innerHeight, window.innerHeight * 2);
};

interface ScrollCanvasProps {
  className?: string;
  style?: React.CSSProperties;
  onFrameChange?: (frame: number) => void;
}

export default function ScrollCanvas({
  className,
  style,
  onFrameChange,
}: ScrollCanvasProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const layoutRef = useRef({ logicalWidth: 1, logicalHeight: 1 });
  const lastRenderedFrameRef = useRef(-1);

  const getCachedFrames = useCallback((): HTMLImageElement[] | null => {
    if (typeof window === "undefined") return null;
    const cacheKey = `__ktcFrameCache_${START_FRAME}_${END_FRAME}` as const;
    const keyed = window[cacheKey];
    if (Array.isArray(keyed) && keyed.length > 0) {
      return keyed;
    }
    if (Array.isArray(window.__ktcFrameCache) && window.__ktcFrameCache.length > 0) {
      return window.__ktcFrameCache;
    }
    return null;
  }, []);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let frames = framesRef.current;
      if (!frames || frames.length === 0) {
        const cached = getCachedFrames();
        if (cached && cached.length > 0) {
          frames = cached;
          framesRef.current = cached;
        }
      }

      if (!frames || frames.length === 0) return;

      const clampedFrame = Math.max(START_FRAME, Math.min(END_FRAME, frameIndex));
      const relativeIndex = clampedFrame - START_FRAME;
      let img = frames[relativeIndex];

      if (!img || !img.complete) {
        for (let offset = 1; offset < FRAME_COUNT; offset++) {
          const prev = frames[relativeIndex - offset];
          if (prev && prev.complete) {
            img = prev;
            break;
          }
          const next = frames[relativeIndex + offset];
          if (next && next.complete) {
            img = next;
            break;
          }
        }
      }

      if (!img || !img.complete) return;

      const logicalWidth =
        layoutRef.current.logicalWidth > 1
          ? layoutRef.current.logicalWidth
          : canvas.clientWidth || window.innerWidth;
      const logicalHeight =
        layoutRef.current.logicalHeight > 1
          ? layoutRef.current.logicalHeight
          : canvas.clientHeight || window.innerHeight;

      const canvasRatio = logicalWidth / logicalHeight;
      const imgNaturalWidth = img.naturalWidth || img.width || 1920;
      const imgNaturalHeight = img.naturalHeight || img.height || 1080;
      const imgRatio = imgNaturalWidth / imgNaturalHeight;

      let drawWidth = logicalWidth;
      let drawHeight = logicalHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = logicalWidth / imgRatio;
        offsetY = (logicalHeight - drawHeight) / 2;
      } else {
        drawWidth = logicalHeight * imgRatio;
        offsetX = (logicalWidth - drawWidth) / 2;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = clampedFrame >= 138 ? "high" : "medium";
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    },
    [getCachedFrames]
  );

  // Sync frames from FrameLoader or fallback preload
  useEffect(() => {
    const cacheKey = `__ktcFrameCache_${START_FRAME}_${END_FRAME}` as const;

    const syncFrames = () => {
      const cached = getCachedFrames();
      if (cached) {
        framesRef.current = cached;
        const maxScroll = getEffectiveMaxScroll();
        const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        const target = getFrameNumberFromProgress(p);
        lastRenderedFrameRef.current = target;
        drawFrame(target);
        onFrameChange?.(target);
      }
    };

    syncFrames();
    window.addEventListener("ktc:framesFullyReady", syncFrames);

    if (!getCachedFrames() && window.__ktcPreloadStarted !== cacheKey) {
      window.__ktcPreloadStarted = cacheKey;
      const frames = new Array<HTMLImageElement>(FRAME_COUNT);

      const isMobilePortrait =
        typeof window !== "undefined" &&
        window.innerWidth < 768 &&
        window.innerHeight > window.innerWidth;
      const baseDir = isMobilePortrait
        ? "/assets/scroll-animation-mobile"
        : "/assets/scroll-animation";

      const loadSingle = (index: number) =>
        new Promise<void>((resolve) => {
          const actualFrame = START_FRAME + index;
          const frameStr = String(actualFrame).padStart(4, "0");
          const img = new Image();
          img.src = `${baseDir}/frame-${frameStr}.webp`;
          img.onload = async () => {
            try {
              await img.decode();
            } catch {
              // ignore decode errors
            }
            frames[index] = img;
            if (index === 0) {
              framesRef.current = frames;
              window[cacheKey] = frames;
              drawFrame(START_FRAME);
            }
            resolve();
          };
          img.onerror = () => resolve();
        });

      loadSingle(0).then(() => {
        for (let i = 1; i < FRAME_COUNT; i++) {
          loadSingle(i);
        }
      });
    }

    return () => {
      window.removeEventListener("ktc:framesFullyReady", syncFrames);
    };
  }, [drawFrame, getCachedFrames, onFrameChange]);

  // High-performance scroll tracking and render loop
  useEffect(() => {
    let animationFrameId: number;
    let lastScrollY = -1;

    const renderLoop = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY !== lastScrollY) {
        lastScrollY = currentScrollY;
        const maxScroll = getEffectiveMaxScroll();
        const progress = Math.max(0, Math.min(1, currentScrollY / maxScroll));
        const targetFrame = getFrameNumberFromProgress(progress);

        if (targetFrame !== lastRenderedFrameRef.current) {
          lastRenderedFrameRef.current = targetFrame;
          drawFrame(targetFrame);
          onFrameChange?.(targetFrame);
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [drawFrame, onFrameChange]);

  // Responsive retina DPR canvas sizing
  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.resetTransform?.();
        ctx.scale(dpr, dpr);
      }

      layoutRef.current.logicalWidth = width;
      layoutRef.current.logicalHeight = height;

      const maxScroll = getEffectiveMaxScroll();
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      drawFrame(getFrameNumberFromProgress(progress));
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [drawFrame]);

  return (
    <canvas
      id="hero-canvas"
      ref={canvasRef}
      className={className}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        zIndex: 0,
        pointerEvents: "none",
        backgroundColor: "#090504",
        ...style,
      }}
    />
  );
}
