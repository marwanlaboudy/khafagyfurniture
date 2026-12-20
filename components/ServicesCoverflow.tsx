"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Image from "next/image";
import VdpModal from "@/components/VdpModal";
import AutomatedGatesModal from "@/components/AutomatedGatesModal";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion";

export interface ServiceItem {
  number: string;
  category: string;
  title: string;
  description: string;
  items: string[];
  image: string;
  video?: string;
  hideVideo?: boolean;
  tryType?: "vdp" | "gates";
}

interface ServicesCoverflowProps {
  services: ServiceItem[];
}

function getCircularDiff(idx: number, p: number, count: number): number {
  let d = (((idx - p) % count) + count) % count;
  if (d > count / 2) d -= count;
  return d;
}

function getShortestDelta(fromIdx: number, toIdx: number, count: number): number {
  let d = (((toIdx - fromIdx) % count) + count) % count;
  if (d > count / 2) d -= count;
  return d;
}

interface CoverflowCardProps {
  service: ServiceItem;
  idx: number;
  count: number;
  progress: MotionValue<number>;
  isMobile: boolean;
  stepX1: number;
  stepX2: number;
  isCenter: boolean;
  isPaused: boolean;
  isAr: boolean;
  onCardClick: (idx: number) => void;
  onSeeVideo: (service: ServiceItem) => void;
  onTryService: (tryType: "vdp" | "gates") => void;
}

function CoverflowCard({
  service,
  idx,
  count,
  progress,
  isMobile,
  stepX1,
  stepX2,
  isCenter,
  isPaused,
  isAr,
  onCardClick,
  onSeeVideo,
  onTryService,
}: CoverflowCardProps) {
  const x = useTransform(progress, (p) => {
    const d = getCircularDiff(idx, p, count);
    const absD = Math.abs(d);
    const sign = d < 0 ? -1 : 1;
    if (absD <= 1) return sign * absD * stepX1;
    if (absD <= 2) return sign * (stepX1 + (absD - 1) * (stepX2 - stepX1));
    return sign * (stepX2 + (absD - 2) * (stepX2 - stepX1));
  });

  // On mobile, pure 2D translate + scale keeps Retina typography razor-sharp and avoids
  // iOS/Android 3D border-radius aliasing & mask compositing bottlenecks.
  const z = useTransform(progress, (p) => {
    if (isMobile) return 0;
    const absD = Math.abs(getCircularDiff(idx, p, count));
    if (absD <= 1) return -110 * absD;
    return -110 - (absD - 1) * 120;
  });

  const rotateY = useTransform(progress, (p) => {
    if (isMobile) return 0;
    const d = getCircularDiff(idx, p, count);
    const absD = Math.abs(d);
    const sign = d < 0 ? -1 : 1;
    if (absD <= 1) return -sign * absD * 24;
    return -sign * Math.min(36, 24 + (absD - 1) * 12);
  });

  const scale = useTransform(progress, (p) => {
    const absD = Math.abs(getCircularDiff(idx, p, count));
    if (isMobile) {
      if (absD <= 1) return 1 - absD * 0.1;
      return Math.max(0.8, 0.9 - (absD - 1) * 0.1);
    }
    if (absD <= 1) return 1 - absD * 0.17;
    return Math.max(0.67, 0.83 - (absD - 1) * 0.16);
  });

  const opacity = useTransform(progress, (p) => {
    const absD = Math.abs(getCircularDiff(idx, p, count));
    if (isMobile) {
      if (absD <= 1) return 1 - absD * 0.34;
      if (absD <= 1.85) return 0.66 * (1 - (absD - 1) / 0.85);
      return 0;
    }
    if (absD <= 1) return 1 - absD * 0.12;
    if (absD <= 2) return 0.88 - (absD - 1) * 0.4;
    if (absD <= 2.65) return 0.48 * (1 - (absD - 2) / 0.65);
    return 0;
  });

  const zIndex = useTransform(progress, (p) => {
    const absD = Math.abs(getCircularDiff(idx, p, count));
    return 30 - Math.round(absD * 10);
  });

  const pointerEvents = useTransform(progress, (p) => {
    const absD = Math.abs(getCircularDiff(idx, p, count));
    const maxVisible = isMobile ? 1.45 : 2.35;
    return absD <= maxVisible ? "auto" : "none";
  });

  // GPU-composited dark veil instead of expensive CSS filter: brightness()
  const dimOverlayOpacity = useTransform(progress, (p) => {
    const absD = Math.abs(getCircularDiff(idx, p, count));
    return Math.min(0.45, absD * 0.38);
  });

  // Smooth gold active ring crossfade during swipe
  const activeBorderOpacity = useTransform(progress, (p) => {
    const absD = Math.abs(getCircularDiff(idx, p, count));
    return Math.max(0, 1 - absD * 1.5);
  });

  // Smoothly slide & illuminate card details on GPU without DOM mount/unmount layout jumps
  const detailsOpacity = useTransform(progress, (p) => {
    const absD = Math.abs(getCircularDiff(idx, p, count));
    return Math.max(0, 1 - absD * 1.35);
  });

  const contentShiftY = useTransform(progress, (p) => {
    const absD = Math.abs(getCircularDiff(idx, p, count));
    const clamped = Math.min(1, absD * 1.15);
    return clamped * (isMobile ? 96 : 112);
  });

  return (
    <motion.div
      style={{
        x,
        z,
        rotateY,
        scale,
        opacity,
        zIndex,
        pointerEvents,
        backfaceVisibility: "hidden",
        WebkitBackfaceVisibility: "hidden",
      }}
      onClick={() => onCardClick(idx)}
      className="absolute w-[min(78vw,326px)] sm:w-[385px] md:w-[430px] h-[440px] sm:h-[500px] md:h-[535px] rounded-[24px] sm:rounded-[28px] cursor-pointer will-change-transform"
    >
      {/* Card Clipping Frame */}
      <div className="relative h-full w-full rounded-[24px] sm:rounded-[28px] overflow-hidden bg-[#15120f] border border-[#D7C9B4]/30 shadow-[0_18px_44px_rgba(0,0,0,0.48)] sm:shadow-[0_28px_68px_rgba(0,0,0,0.5)] [transform:translateZ(0)]">
        {/* Photograph */}
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 80vw, 430px"
          draggable={false}
          priority={idx <= 1 || idx === count - 1}
          className={`object-cover select-none transition-transform duration-1000 ease-out ${
            isCenter ? "scale-[1.03]" : "scale-100"
          }`}
        />

        {/* Editorial Bottom Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120f0c] via-[#120f0c]/86 via-52% to-[#120f0c]/10"
        />

        {/* Inactive Card Dimming Veil (zero CSS filter overhead) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOverlayOpacity }}
          className="pointer-events-none absolute inset-0 bg-[#0d0b09]"
        />

        {/* Top Number & Pause Badge */}
        <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 pt-4 sm:pt-5">
          <span className="rounded-full border border-[#B6935B]/60 bg-[#120f0c]/80 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#EFE6D8]">
            {service.number}
          </span>
          {isCenter && isPaused && (
            <span className="rounded-full border border-[#B6935B]/60 bg-[#120f0c]/85 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#DF9926]">
              Paused · Tap to play
            </span>
          )}
        </div>

        {/* Bottom Editorial Content (GPU-translated, never mounts/unmounts mid-swipe) */}
        <motion.div
          style={{ y: contentShiftY }}
          className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 space-y-2.5 will-change-transform"
        >
          <div className="space-y-1">
            <p className="text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B6935B]">
              {service.category}
            </p>
            <h4 className="font-serif text-[21px] sm:text-[26px] font-light leading-[1.18] text-[#F4ECE0]">
              {service.title}
            </h4>
          </div>

          <motion.div
            style={{ opacity: detailsOpacity }}
            className="space-y-2.5 pt-0.5"
          >
            <p className="text-[11.5px] sm:text-xs leading-relaxed text-[#D7C9B4]/88 font-light line-clamp-3 sm:line-clamp-none">
              {service.description}
            </p>
            <ul className="space-y-1 border-t border-[#D7C9B4]/15 pt-2 text-[10.5px] sm:text-[11px] text-[#D7C9B4]/80">
              {service.items.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B6935B]" />
                  <span className="line-clamp-1 sm:line-clamp-none">{point}</span>
                </li>
              ))}
            </ul>

            {(service.tryType || !service.hideVideo) && (
              <div className="pt-1 flex flex-wrap items-center gap-2">
                {service.tryType && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onTryService(service.tryType!);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DF9926]/80 bg-[#DF9926]/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f6f2ea] hover:bg-[#DF9926]/30 hover:border-[#DF9926] transition cursor-pointer"
                  >
                    <span className="relative flex h-2.5 w-2.5 items-center justify-center" aria-hidden="true">
                      <span className="absolute inset-0 rounded-full bg-[#DF9926]/40 animate-ping" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-[#DF9926]" />
                    </span>
                    <span>{isAr ? "جرّب" : "Try"}</span>
                  </button>
                )}

                {!service.hideVideo && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSeeVideo(service);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-[#DF9926]/80 bg-[#DF9926]/15 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f6f2ea] hover:bg-[#DF9926]/30 hover:border-[#DF9926] transition cursor-pointer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3 w-3 text-[#DF9926]"
                      aria-hidden="true"
                    >
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                    <span>{isAr ? "شاهد الفيديو" : "See Video"}</span>
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Smooth Active Gold Highlight Border */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: activeBorderOpacity }}
        className="pointer-events-none absolute inset-0 rounded-[24px] sm:rounded-[28px] border-[1.5px] border-[#DF9926] ring-1 ring-[#DF9926]/30"
      />
    </motion.div>
  );
}

export default function ServicesCoverflow({ services }: ServicesCoverflowProps) {
  const { isAr } = useLanguage();
  const [videoService, setVideoService] = useState<ServiceItem | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoStep, setVideoStep] = useState(0);
  const [tryVdpOpen, setTryVdpOpen] = useState(false);
  const [tryGatesOpen, setTryGatesOpen] = useState(false);
  const count = services.length;

  useEffect(() => {
    if (!videoService || videoService.video || !videoPlaying) return;
    const id = window.setInterval(() => {
      setVideoStep((s) => (s + 1) % 3);
    }, 3200);
    return () => window.clearInterval(id);
  }, [videoService, videoPlaying]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(390);
  const [isCoarsePointer, setIsCoarsePointer] = useState(true);
  const [completedOnce, setCompletedOnce] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const progress = useMotionValue(0);
  const virtualIndexRef = useRef(0);
  const activeIndexRef = useRef(0);
  const animControlsRef = useRef<AnimationPlaybackControls | null>(null);
  const isDraggingRef = useRef(false);
  const suppressClickUntilRef = useRef(0);
  const wheelLockRef = useRef(0);
  const pauseAutoUntilRef = useRef(0);
  const programmaticScrollUntilRef = useRef(0);

  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
  // Only pin vertical page scroll on desktop fine-pointer devices; mobile/tablet scroll naturally
  const enableDesktopPin = !isMobile && !isTablet && !isCoarsePointer;

  const mobileCardWidth = Math.min(326, Math.max(272, viewportWidth * 0.78));
  const stepX1 = isMobile
    ? Math.round(mobileCardWidth * 0.94 + 12)
    : isTablet
      ? 310
      : 370;
  const stepX2 = isMobile ? Math.round(stepX1 * 1.9) : isTablet ? 530 : 650;
  const stepX1Ref = useRef(stepX1);
  useEffect(() => {
    stepX1Ref.current = stepX1;
  }, [stepX1]);

  // Measure viewport & pointer capability + pre-decode service images for zero-hitch first swipe
  useEffect(() => {
    const updateViewport = () => {
      setViewportWidth(window.innerWidth);
      setIsCoarsePointer(
        window.matchMedia?.("(pointer: coarse)").matches ?? window.innerWidth < 1024
      );
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);

    services.forEach((s) => {
      const img = new window.Image();
      img.src = s.image;
      img.decode?.().catch(() => {});
    });

    return () => window.removeEventListener("resize", updateViewport);
  }, [services]);

  const animateToVirtual = useCallback(
    (
      targetVirtual: number,
      options?: { velocity?: number; gentle?: boolean; syncScroll?: boolean }
    ) => {
      virtualIndexRef.current = targetVirtual;
      const wrapped = ((targetVirtual % count) + count) % count;
      activeIndexRef.current = wrapped;
      setActiveIndex(wrapped);

      animControlsRef.current?.stop();
      animControlsRef.current = animate(progress, targetVirtual, {
        type: "spring",
        stiffness: options?.gentle ? 190 : 310,
        damping: options?.gentle ? 28 : 34,
        mass: 0.88,
        velocity: options?.velocity ?? 0,
      });

      if (options?.syncScroll && enableDesktopPin && !completedOnce) {
        const track = trackRef.current;
        if (track) {
          const rect = track.getBoundingClientRect();
          const scrollable = rect.height - window.innerHeight;
          if (
            scrollable > 0 &&
            rect.top <= 10 &&
            rect.bottom >= window.innerHeight - 10
          ) {
            const trackDocTop = rect.top + window.scrollY;
            const targetY = trackDocTop + ((wrapped + 0.5) / count) * scrollable;
            programmaticScrollUntilRef.current = Date.now() + 750;
            window.scrollTo({ top: targetY, behavior: "smooth" });
          }
        }
      }
    },
    [completedOnce, count, enableDesktopPin, progress]
  );

  const goByDelta = useCallback(
    (delta: number, syncScroll = true) => {
      pauseAutoUntilRef.current = Date.now() + 5500;
      animateToVirtual(virtualIndexRef.current + delta, { syncScroll });
    },
    [animateToVirtual]
  );

  const jumpToServiceIndex = useCallback(
    (targetIdx: number) => {
      pauseAutoUntilRef.current = Date.now() + 5500;
      const currentWrapped = ((virtualIndexRef.current % count) + count) % count;
      const delta = getShortestDelta(currentWrapped, targetIdx, count);
      if (delta === 0) return;
      animateToVirtual(virtualIndexRef.current + delta, { syncScroll: true });
    },
    [animateToVirtual, count]
  );

  // Desktop-only scroll-pinning on first pass (never hijacks mobile/touch scrolling)
  useEffect(() => {
    if (!enableDesktopPin || completedOnce) return;

    const handleScroll = () => {
      if (isDraggingRef.current) return;
      if (Date.now() < programmaticScrollUntilRef.current) return;

      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      if (rect.top <= 4 && rect.bottom >= window.innerHeight - 8) {
        const scrollRatio = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
        const targetIdx = Math.floor(scrollRatio * count);
        const currentWrapped = ((virtualIndexRef.current % count) + count) % count;
        if (targetIdx !== currentWrapped) {
          pauseAutoUntilRef.current = Date.now() + 2200;
          const delta = getShortestDelta(currentWrapped, targetIdx, count);
          animateToVirtual(virtualIndexRef.current + delta, { syncScroll: false });
        }
      }

      if (rect.bottom <= window.innerHeight + 4) {
        const oldHeight = rect.height;
        const newHeight = sticky ? sticky.offsetHeight : window.innerHeight;
        const heightDelta = Math.max(0, oldHeight - newHeight);
        setCompletedOnce(true);
        if (heightDelta > 0) {
          requestAnimationFrame(() => {
            window.scrollTo(0, Math.max(0, window.scrollY - heightDelta));
          });
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [animateToVirtual, completedOnce, count, enableDesktopPin]);

  // Gentle 4.5s auto-advance when visible and idle
  useEffect(() => {
    if (isPaused || isHovered) return;
    const timer = window.setInterval(() => {
      if (isDraggingRef.current) return;
      if (typeof document !== "undefined" && document.hidden) return;
      if (Date.now() < pauseAutoUntilRef.current) return;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.1;
      if (!inView) return;
      animateToVirtual(virtualIndexRef.current + 1, {
        gentle: true,
        syncScroll: false,
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [animateToVirtual, isHovered, isPaused]);

  // Native non-passive touch handler for 1:1 120fps horizontal swipe + conflict-free vertical page scroll
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastTime = 0;
    let velocityPxPerMs = 0;
    let startProgress = 0;
    let axis: "x" | "y" | null = null;
    let activeTouchId: number | null = null;

    const findTouch = (touches: TouchList, id: number | null): Touch | null => {
      if (id === null) return touches[0] ?? null;
      for (let i = 0; i < touches.length; i++) {
        if (touches[i].identifier === id) return touches[i];
      }
      return null;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      activeTouchId = t.identifier;
      startX = t.clientX;
      startY = t.clientY;
      lastX = t.clientX;
      lastTime = performance.now();
      velocityPxPerMs = 0;
      axis = null;

      animControlsRef.current?.stop();
      startProgress = progress.get();
      pauseAutoUntilRef.current = Date.now() + 6000;
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = findTouch(e.touches, activeTouchId);
      if (!t) return;

      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      if (axis === null) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
        if (axis === "y") {
          isDraggingRef.current = false;
          // Restore nearest slot if caught slightly mid-spring
          const snapTarget = Math.round(startProgress);
          if (Math.abs(progress.get() - snapTarget) > 0.001) {
            animateToVirtual(snapTarget, { syncScroll: false });
          }
          return;
        }
        isDraggingRef.current = true;
      }

      if (axis !== "x") return;

      if (e.cancelable) {
        e.preventDefault();
      }

      const now = performance.now();
      const dt = now - lastTime;
      if (dt > 0) {
        const instantVel = (t.clientX - lastX) / dt;
        velocityPxPerMs = velocityPxPerMs * 0.35 + instantVel * 0.65;
        lastX = t.clientX;
        lastTime = now;
      }

      const span = Math.max(180, stepX1Ref.current);
      const nextProgress = startProgress - dx / span;
      progress.set(nextProgress);

      const liveWrapped = ((Math.round(nextProgress) % count) + count) % count;
      if (liveWrapped !== activeIndexRef.current) {
        activeIndexRef.current = liveWrapped;
        setActiveIndex(liveWrapped);
      }
    };

    const finishTouch = () => {
      activeTouchId = null;
      if (axis !== "x") {
        axis = null;
        isDraggingRef.current = false;
        return;
      }

      axis = null;
      isDraggingRef.current = false;
      suppressClickUntilRef.current = Date.now() + 80;
      pauseAutoUntilRef.current = Date.now() + 6000;

      const now = performance.now();
      const effectiveVelPxPerSec =
        now - lastTime > 95 ? 0 : velocityPxPerMs * 1000;
      const span = Math.max(180, stepX1Ref.current);
      const vProgress = -effectiveVelPxPerSec / span;

      const currentProgress = progress.get();
      const baseIndex = Math.round(startProgress);
      const deltaProgress = currentProgress - baseIndex;

      let targetVirtual = baseIndex;
      if (Math.abs(deltaProgress) > 0.85) {
        targetVirtual = Math.round(currentProgress + vProgress * 0.16);
      } else if (deltaProgress > 0.14 || vProgress > 0.42) {
        targetVirtual = baseIndex + 1;
      } else if (deltaProgress < -0.14 || vProgress < -0.42) {
        targetVirtual = baseIndex - 1;
      }

      animateToVirtual(targetVirtual, {
        velocity: vProgress,
        syncScroll: false,
      });
    };

    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: false });
    stage.addEventListener("touchend", finishTouch, { passive: true });
    stage.addEventListener("touchcancel", finishTouch, { passive: true });

    return () => {
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", finishTouch);
      stage.removeEventListener("touchcancel", finishTouch);
    };
  }, [animateToVirtual, count, progress]);

  // Desktop mouse drag support
  const mouseDragRef = useRef<{
    pointerId: number;
    startX: number;
    lastX: number;
    lastTime: number;
    velocityPxPerMs: number;
    startProgress: number;
    moved: boolean;
  } | null>(null);

  const handleMousePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    animControlsRef.current?.stop();
    pauseAutoUntilRef.current = Date.now() + 6000;
    mouseDragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityPxPerMs: 0,
      startProgress: progress.get(),
      moved: false,
    };
  };

  const handleMousePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = mouseDragRef.current;
    if (!state || e.pointerId !== state.pointerId) return;
    const dx = e.clientX - state.startX;

    if (!state.moved) {
      if (Math.abs(dx) < 5) return;
      state.moved = true;
      isDraggingRef.current = true;
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    const now = performance.now();
    const dt = now - state.lastTime;
    if (dt > 0) {
      const instantVel = (e.clientX - state.lastX) / dt;
      state.velocityPxPerMs = state.velocityPxPerMs * 0.35 + instantVel * 0.65;
      state.lastX = e.clientX;
      state.lastTime = now;
    }

    const span = Math.max(220, stepX1);
    const nextProgress = state.startProgress - dx / span;
    progress.set(nextProgress);

    const liveWrapped = ((Math.round(nextProgress) % count) + count) % count;
    if (liveWrapped !== activeIndexRef.current) {
      activeIndexRef.current = liveWrapped;
      setActiveIndex(liveWrapped);
    }
  };

  const handleMousePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = mouseDragRef.current;
    if (!state || e.pointerId !== state.pointerId) return;
    mouseDragRef.current = null;

    if (!state.moved) {
      isDraggingRef.current = false;
      return;
    }

    isDraggingRef.current = false;
    suppressClickUntilRef.current = Date.now() + 80;
    e.currentTarget.releasePointerCapture?.(e.pointerId);

    const now = performance.now();
    const effectiveVelPxPerSec =
      now - state.lastTime > 95 ? 0 : state.velocityPxPerMs * 1000;
    const span = Math.max(220, stepX1);
    const vProgress = -effectiveVelPxPerSec / span;

    const currentProgress = progress.get();
    const baseIndex = Math.round(state.startProgress);
    const deltaProgress = currentProgress - baseIndex;

    let targetVirtual = baseIndex;
    if (Math.abs(deltaProgress) > 0.85) {
      targetVirtual = Math.round(currentProgress + vProgress * 0.16);
    } else if (deltaProgress > 0.14 || vProgress > 0.42) {
      targetVirtual = baseIndex + 1;
    } else if (deltaProgress < -0.14 || vProgress < -0.42) {
      targetVirtual = baseIndex - 1;
    }

    animateToVirtual(targetVirtual, {
      velocity: vProgress,
      syncScroll: true,
    });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 15) {
      return;
    }
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    wheelLockRef.current = now;
    if (e.deltaX > 0) goByDelta(1);
    else goByDelta(-1);
  };

  const handleCardClick = useCallback(
    (idx: number) => {
      if (Date.now() < suppressClickUntilRef.current) return;
      const currentWrapped = ((virtualIndexRef.current % count) + count) % count;
      const delta = getShortestDelta(currentWrapped, idx, count);
      if (delta === 0) {
        setIsPaused((p) => !p);
      } else {
        setIsPaused(false);
        pauseAutoUntilRef.current = Date.now() + 5500;
        animateToVirtual(virtualIndexRef.current + delta, { syncScroll: true });
      }
    },
    [animateToVirtual, count]
  );

  const activeService = services[activeIndex];

  return (
    <div
      ref={trackRef}
      style={
        enableDesktopPin && !completedOnce
          ? { height: `${count * 52}vh` }
          : undefined
      }
      className="relative w-full"
    >
      <div
        ref={stickyRef}
        onWheel={handleWheel}
        className={`${
          enableDesktopPin && !completedOnce
            ? "sticky top-0 min-h-screen pt-20 pb-6"
            : "relative py-2 sm:py-6"
        } flex flex-col justify-center select-none space-y-5 sm:space-y-4`}
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D7C9B4]/15 pb-3">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "قدراتنا الكاملة" : "Full Capabilities"}
            </p>
            <h3 className="text-2xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "خدماتنا بالتفصيل" : "Our Services in Detail"}
            </h3>
          </div>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#D7C9B4]/60">
            {isMobile
              ? isAr
                ? "اسحب للاستكشاف"
                : "Swipe to explore"
              : isAr
                ? "اسحب أو مرر للاستكشاف"
                : "Swipe or scroll"}{" "}
            · {activeIndex + 1} / {count}
          </p>
        </div>

        {/* Coverflow / Mobile Peek Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onPointerDown={handleMousePointerDown}
          onPointerMove={handleMousePointerMove}
          onPointerUp={handleMousePointerUp}
          onPointerCancel={handleMousePointerUp}
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Our Services in Detail"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goByDelta(1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goByDelta(-1);
            }
          }}
          className="relative -mx-6 sm:mx-0 h-[456px] sm:h-[545px] md:h-[580px] w-[calc(100%+3rem)] sm:w-full overflow-hidden flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing focus:outline-none"
          style={isMobile ? undefined : { perspective: "1300px" }}
        >
          {services.map((service, idx) => (
            <CoverflowCard
              key={service.number}
              service={service}
              idx={idx}
              count={count}
              progress={progress}
              isMobile={isMobile}
              stepX1={stepX1}
              stepX2={stepX2}
              isCenter={idx === activeIndex}
              isPaused={isPaused}
              isAr={isAr}
              onCardClick={handleCardClick}
              onSeeVideo={(s) => {
                setVideoStep(0);
                setVideoPlaying(true);
                setVideoService(s);
              }}
              onTryService={(type) => {
                if (type === "vdp") setTryVdpOpen(true);
                else if (type === "gates") setTryGatesOpen(true);
              }}
            />
          ))}

          {/* Desktop subtle edge vignette overlays (GPU-friendly replacement for CSS mask-image on 3D perspective stage) */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 z-40 w-14 bg-gradient-to-r from-[#181512] to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 z-40 w-14 bg-gradient-to-l from-[#181512] to-transparent"
          />
        </div>

        {/* Controls + Pagination Dots */}
        <div className="flex flex-col items-center gap-2">
          <div
            dir="ltr"
            className="inline-flex items-center gap-2.5 sm:gap-4 rounded-full border border-[#D7C9B4]/20 bg-[#241F1B]/95 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[#EFE6D8] shadow-lg"
          >
            <button
              type="button"
              onClick={() => goByDelta(-1)}
              aria-label="Previous service"
              className="flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#D7C9B4]/20 bg-white/5 active:scale-95 hover:border-[#B6935B] hover:text-[#B6935B] transition cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 18l-6-6 6-6"
                />
              </svg>
            </button>

            <span className="min-w-[180px] sm:min-w-[240px] text-center text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#EFE6D8] truncate px-1">
              {activeService.category}
            </span>

            <button
              type="button"
              onClick={() => goByDelta(1)}
              aria-label="Next service"
              className="flex h-9 w-9 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#D7C9B4]/20 bg-white/5 active:scale-95 hover:border-[#B6935B] hover:text-[#B6935B] transition cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 18l6-6-6-6"
                />
              </svg>
            </button>
          </div>

          {/* Pagination Dots with comfortable mobile tap targets */}
          <div className="flex items-center gap-0.5">
            {services.map((s, idx) => (
              <button
                key={s.number}
                type="button"
                aria-label={`Go to ${s.title}`}
                onClick={() => jumpToServiceIndex(idx)}
                className="group py-2 px-1 cursor-pointer focus:outline-none"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-[#B6935B]"
                      : "w-2 bg-[#D7C9B4]/25 group-hover:bg-[#D7C9B4]/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Service Video Showcase Modal */}
      <AnimatePresence>
        {videoService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setVideoService(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${videoService.title} Video`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#B6935B]/40 bg-[#161310] text-[#f6f2ea] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#DF9926]">
                    {videoService.number} · {videoService.category}
                  </p>
                  <h4 className="text-lg sm:text-xl font-light text-white">
                    {videoService.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setVideoService(null)}
                  aria-label="Close video"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Video Viewport */}
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                {videoService.video ? (
                  <video
                    src={videoService.video}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <motion.img
                      key={`${videoService.number}-${videoStep}`}
                      src={videoService.image}
                      alt={videoService.title}
                      initial={{ scale: 1.02, opacity: 0.7 }}
                      animate={
                        videoPlaying
                          ? { scale: 1.12, opacity: 1 }
                          : { scale: 1.05, opacity: 1 }
                      }
                      transition={{ duration: 3.2, ease: "easeOut" }}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />

                    {/* Top Showcase Badge */}
                    <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-white/85">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 border border-white/15">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            videoPlaying
                              ? "bg-[#DF9926] animate-pulse"
                              : "bg-white/40"
                          }`}
                        />
                        {isAr ? "عرض خدمة FIRST-EB" : "FIRST-EB · Service Reel"}
                      </span>
                      <span className="rounded-full bg-black/60 px-2.5 py-1 border border-white/15">
                        0{videoStep + 1} / 03
                      </span>
                    </div>

                    {/* Animated Caption */}
                    <div className="absolute bottom-4 inset-x-5 space-y-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#DF9926]">
                        {videoService.category}
                      </p>
                      <p className="text-base sm:text-xl font-light text-white">
                        {videoService.items[videoStep] ?? videoService.description}
                      </p>

                      {/* Progress Bar + Play/Pause */}
                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={() => setVideoPlaying((p) => !p)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white hover:bg-white/20 cursor-pointer"
                        >
                          {videoPlaying
                            ? isAr
                              ? "إيقاف"
                              : "Pause"
                            : isAr
                              ? "تشغيل"
                              : "Play"}
                        </button>
                        <div className="flex-1 grid grid-cols-3 gap-1.5">
                          {[0, 1, 2].map((i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => setVideoStep(i)}
                              aria-label={`Scene ${i + 1}`}
                              className="h-1.5 rounded-full bg-white/20 overflow-hidden cursor-pointer"
                            >
                              <span
                                className={`block h-full rounded-full transition-all duration-500 ${
                                  i === videoStep
                                    ? "w-full bg-[#DF9926]"
                                    : i < videoStep
                                      ? "w-full bg-white/60"
                                      : "w-0"
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Interactive VDP & Automated Gates Modals from Service Cards */}
      <VdpModal open={tryVdpOpen} onClose={() => setTryVdpOpen(false)} />
      <AutomatedGatesModal
        open={tryGatesOpen}
        onClose={() => setTryGatesOpen(false)}
      />
    </div>
  );
}
