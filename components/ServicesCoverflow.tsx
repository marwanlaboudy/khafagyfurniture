"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export interface ServiceItem {
  number: string;
  category: string;
  title: string;
  description: string;
  items: string[];
  image: string;
}

interface ServicesCoverflowProps {
  services: ServiceItem[];
}

export default function ServicesCoverflow({ services }: ServicesCoverflowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(1200);
  const [dragOffset, setDragOffset] = useState(0);
  const [completedOnce, setCompletedOnce] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const dragStartXRef = useRef<number | null>(null);
  const wheelLockRef = useRef<number>(0);
  const pauseAutoUntilRef = useRef<number>(0);

  const count = services.length;
  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

  useEffect(() => {
    const check = () => setViewportWidth(window.innerWidth);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Pin Services in viewport on first scroll-through; once finished and scrolled past, unlock for free scrolling
  useEffect(() => {
    if (completedOnce) return;

    const handleScroll = () => {
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
      const targetIdx = Math.floor(progress * count);
      pauseAutoUntilRef.current = Date.now() + 1800;
      setActiveIndex(targetIdx);

      // Once user finishes all slides and scrolls past the bottom of the pin track, collapse the extra track height seamlessly
      if (rect.bottom <= window.innerHeight + 4) {
        const oldHeight = rect.height;
        const newHeight = sticky ? sticky.offsetHeight : window.innerHeight;
        const delta = Math.max(0, oldHeight - newHeight);
        setCompletedOnce(true);
        if (delta > 0) {
          requestAnimationFrame(() => {
            window.scrollTo(0, Math.max(0, window.scrollY - delta));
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
  }, [count, completedOnce]);

  // Gentle 4.5s auto-advance (right-to-left) when not paused or hovered
  const [isHovered, setIsHovered] = useState(false);
  useEffect(() => {
    if (isPaused || isHovered) return;
    const timer = window.setInterval(() => {
      if (Date.now() < pauseAutoUntilRef.current) return;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;
      setActiveIndex((i) => (i + 1) % count);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [count, isPaused, isHovered]);

  const jumpToIndex = (nextIdx: number) => {
    pauseAutoUntilRef.current = Date.now() + 5000;
    const clamped = ((nextIdx % count) + count) % count;
    setActiveIndex(clamped);

    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const scrollable = rect.height - window.innerHeight;
    if (scrollable > 0 && rect.top <= 10 && rect.bottom >= window.innerHeight - 10) {
      const trackDocTop = rect.top + window.scrollY;
      const targetY = trackDocTop + ((clamped + 0.5) / count) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  const goPrev = () => jumpToIndex(activeIndex - 1);
  const goNext = () => jumpToIndex(activeIndex + 1);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 15) {
      return;
    }
    const now = Date.now();
    if (now - wheelLockRef.current < 320) return;
    wheelLockRef.current = now;
    if (e.deltaX > 0) goNext();
    else goPrev();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    setDragOffset(Math.max(-90, Math.min(90, dx * 0.45)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    setDragOffset(0);
    if (Math.abs(dx) < 32) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const activeService = services[activeIndex];
  const stepX1 = isMobile ? 185 : isTablet ? 310 : 370;
  const stepX2 = isMobile ? 310 : isTablet ? 530 : 650;

  return (
    <div
      ref={sectionRef(trackRef)}
      style={completedOnce ? undefined : { height: `${count * 55}vh` }}
      className="relative w-full"
    >
      <div
        ref={stickyRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`${
          completedOnce ? "relative py-6" : "sticky top-0 min-h-screen pt-20 pb-6"
        } flex flex-col justify-center select-none space-y-4`}
      >
        {/* Header pinned cleanly below Navbar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D7C9B4]/15 pb-3">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              Full Capabilities
            </p>
            <h3 className="text-2xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              Our Services in Detail
            </h3>
          </div>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#D7C9B4]/60">
            Swipe or scroll · {activeIndex + 1} / {count}
          </p>
        </div>

        {/* 3D Curved Museum Coverflow Stage (soft edge fade + guaranteed rounded corners on iOS/mobile) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative -mx-6 sm:mx-0 h-[445px] sm:h-[540px] md:h-[580px] w-[calc(100%+3rem)] sm:w-full overflow-hidden flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing"
          style={{
            perspective: "1300px",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          }}
        >
          {services.map((service, idx) => {
            const d = getOffset(idx);
            const absD = Math.abs(d);
            const isCenter = d === 0;
            const visible = isMobile ? absD <= 1 : absD <= 2;

            const baseShift =
              absD === 0 ? 0 : absD === 1 ? Math.sign(d) * stepX1 : Math.sign(d) * stepX2;
            const xShift = baseShift + dragOffset * (isCenter ? 1 : 0.7);
            const zShift = absD === 0 ? (isMobile ? 45 : 90) : absD === 1 ? -75 : -200;
            // Concave gallery arc: side cards angle inward toward the center
            const rotY = d === 0 ? 0 : Math.sign(d) * -(isMobile ? 22 : absD === 1 ? 26 : 38);
            const scale = absD === 0 ? 1 : absD === 1 ? (isMobile ? 0.78 : 0.82) : 0.66;
            const opacity = !visible ? 0 : absD === 0 ? 1 : absD === 1 ? (isMobile ? 0.75 : 0.88) : 0.5;

            return (
              <motion.div
                key={service.number}
                initial={false}
                animate={{
                  x: xShift,
                  z: zShift,
                  rotateY: rotY,
                  scale,
                  opacity,
                }}
                transition={{
                  duration: dragOffset !== 0 ? 0.12 : 0.85,
                  ease: [0.65, 0, 0.35, 1],
                }}
                onClick={() => {
                  if (Math.abs(dragOffset) >= 6) return;
                  if (isCenter) {
                    setIsPaused((p) => !p);
                  } else {
                    setIsPaused(false);
                    jumpToIndex(idx);
                  }
                }}
                style={{
                  zIndex: 30 - absD * 10,
                  pointerEvents: visible ? "auto" : "none",
                }}
                className={`absolute w-[262px] sm:w-[385px] md:w-[430px] h-[395px] sm:h-[495px] md:h-[535px] rounded-[26px] sm:rounded-[28px] border-[1.5px] shadow-[0_28px_70px_rgba(0,0,0,0.45)] ${
                  isCenter
                    ? "border-[#DF9926] ring-1 ring-[#DF9926]/35 cursor-pointer"
                    : "border-[#D7C9B4]/35 cursor-pointer"
                }`}
              >
                {/* Inner rounded clipper with GPU isolation so motion.img never escapes border-radius on Safari/iOS */}
                <div
                  style={{
                    isolation: "isolate",
                    transform: "translateZ(0)",
                    WebkitMaskImage: "-webkit-radial-gradient(white, black)",
                  }}
                  className="relative h-full w-full rounded-[25px] sm:rounded-[27px] overflow-hidden"
                >
                  {/* Category Photograph with subtle Ken Burns breathing animation on active card */}
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    draggable={false}
                    initial={false}
                    animate={
                      isCenter
                        ? {
                            scale: [1.02, 1.09, 1.02],
                            x: [0, -8, 0],
                            y: [0, -5, 0],
                            filter: "brightness(1)",
                          }
                        : {
                            scale: 1.02,
                            x: 0,
                            y: 0,
                            filter: "brightness(0.75)",
                          }
                    }
                    transition={
                      isCenter
                        ? {
                            scale: { duration: 11, repeat: Infinity, ease: "easeInOut" },
                            x: { duration: 11, repeat: Infinity, ease: "easeInOut" },
                            y: { duration: 11, repeat: Infinity, ease: "easeInOut" },
                            filter: { duration: 0.6, ease: "easeOut" },
                          }
                        : { duration: 0.6, ease: "easeOut" }
                    }
                    className="absolute inset-0 h-full w-full object-cover will-change-transform"
                  />

                  {/* Smooth bottom editorial scrim letting top 45% of photo breathe cleanly */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isCenter
                        ? "bg-gradient-to-t from-[#120f0c] via-[#120f0c]/82 via-50% to-transparent"
                        : "bg-gradient-to-t from-[#120f0c]/95 via-[#120f0c]/45 to-[#120f0c]/15"
                    }`}
                  />

                  {/* Top Badge */}
                  <div className="relative z-10 flex items-center justify-between px-5 sm:px-6 pt-5">
                    <span className="rounded-full border border-[#B6935B]/60 bg-black/55 backdrop-blur-md px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#D7C9B4]">
                      {service.number}
                    </span>
                    {isCenter && isPaused && (
                      <span className="rounded-full border border-[#B6935B]/60 bg-black/70 backdrop-blur-md px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#B6935B]">
                        Paused · Tap to play
                      </span>
                    )}
                  </div>

                  {/* Bottom Editorial Content */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 space-y-2">
                    <div className="space-y-1">
                      <p className="text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.26em] text-[#B6935B]">
                        {service.category}
                      </p>
                      <h4 className="font-serif text-xl sm:text-[26px] font-light leading-snug text-[#F4ECE0]">
                        {service.title}
                      </h4>
                    </div>

                    {isCenter && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28 }}
                        className="space-y-2 pt-0.5"
                      >
                        <p className="text-[11px] sm:text-xs leading-relaxed text-[#D7C9B4]/85 font-light">
                          {service.description}
                        </p>
                        <ul className="hidden sm:block space-y-1 border-t border-[#D7C9B4]/15 pt-2 text-[11px] text-[#D7C9B4]/80">
                          {service.items.map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B6935B]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Glassmorphic Pill Controls + Dots */}
        <div className="flex flex-col items-center gap-2.5">
          <div className="inline-flex items-center gap-3 sm:gap-4 rounded-full border border-[#D7C9B4]/20 bg-[#241F1B]/90 backdrop-blur-xl px-3 py-2 text-[#EFE6D8] shadow-lg">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous service"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D7C9B4]/20 bg-white/5 hover:border-[#B6935B] hover:text-[#B6935B] transition cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <span className="min-w-[175px] sm:min-w-[240px] text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#EFE6D8] truncate px-1">
              {activeService.category}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next service"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D7C9B4]/20 bg-white/5 hover:border-[#B6935B] hover:text-[#B6935B] transition cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center gap-2">
            {services.map((s, idx) => (
              <button
                key={s.number}
                type="button"
                aria-label={`Go to ${s.title}`}
                onClick={() => jumpToIndex(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-6 bg-[#B6935B]"
                    : "w-2 bg-[#D7C9B4]/25 hover:bg-[#D7C9B4]/45"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function sectionRef(ref: React.RefObject<HTMLDivElement | null>) {
  return ref;
}
