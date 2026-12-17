"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import FrameLoader from "@/components/FrameLoader";
import ScrollCanvas, { getEffectiveMaxScroll } from "@/components/ScrollCanvas";
import AnimationSpacer from "@/components/AnimationSpacer";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import SecurityPhoneModal from "@/components/SecurityPhoneModal";
import { useLanguage } from "@/context/LanguageContext";
import EnterWalkthrough, {
  MOBILE_ENTER_FRAMES,
  TOTAL_ENTER_FRAMES,
  getEnterFrameSrc,
} from "@/components/EnterWalkthrough";

export default function Page() {
  const { isAr } = useLanguage();
  const [isLoading, setIsLoading] = useState(true);
  const [currentFrame, setCurrentFrame] = useState(1);
  const [hasEntered, setHasEntered] = useState(false);
  const [skipWalkthrough, setSkipWalkthrough] = useState(false);
  const [isInsideHouse, setIsInsideHouse] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [isMobilePortrait, setIsMobilePortrait] = useState(false);

  useEffect(() => {
    const updateLayout = () => {
      setIsMobilePortrait(
        window.innerWidth < 768 && window.innerHeight > window.innerWidth
      );
    };
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const showIntroTitle = currentFrame <= 10;
  const isFinalFacade = !isLoading && currentFrame >= 138;
  const introProgress = Math.max(0, Math.min(1, (currentFrame - 1) / 9));
  const canvasBlur = (1 - introProgress) * 10;
  const canvasOpacity = 0.45 + introProgress * 0.55;

  // Preload high-quality final frame + all 149 enter/walkthrough frames after initial load
  useEffect(() => {
    if (isLoading) return;

    const finalImg = new window.Image();
    finalImg.src = isMobilePortrait
      ? "/assets/transition/villa-final-hq-mobile.webp"
      : "/assets/transition/villa-final-hq.webp";
    finalImg.decode?.().catch(() => {});

    const totalEnterFrames = isMobilePortrait
      ? MOBILE_ENTER_FRAMES
      : TOTAL_ENTER_FRAMES;
    const win = window as Window & {
      __ktcWalkthroughCache?: HTMLImageElement[];
      __ktcWalkthroughCacheMobile?: HTMLImageElement[];
    };
    const existingCache = isMobilePortrait
      ? win.__ktcWalkthroughCacheMobile
      : win.__ktcWalkthroughCache;
    if (!Array.isArray(existingCache) || existingCache.length !== totalEnterFrames) {
      const frames = new Array<HTMLImageElement>(totalEnterFrames);
      if (isMobilePortrait) {
        win.__ktcWalkthroughCacheMobile = frames;
      } else {
        win.__ktcWalkthroughCache = frames;
      }
      for (let i = 0; i < totalEnterFrames; i++) {
        const img = new window.Image();
        img.src = getEnterFrameSrc(i, isMobilePortrait);
        img.onload = () => {
          frames[i] = img;
          img.decode?.().catch(() => {});
        };
      }
    }
  }, [isLoading, isMobilePortrait]);

  // Prevent scrolling back up above the interior once inside the house (allow scrolling down to About & back up to interior)
  useEffect(() => {
    if (!hasEntered) return;

    const getMinScroll = () => getEffectiveMaxScroll();

    const clampScroll = () => {
      const minY = getMinScroll();
      if (window.scrollY < minY) {
        window.scrollTo(0, minY);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY < 0 && window.scrollY <= getMinScroll() + 1) {
        e.preventDefault();
      }
    };

    clampScroll();
    window.addEventListener("scroll", clampScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      window.removeEventListener("scroll", clampScroll);
      window.removeEventListener("wheel", handleWheel);
    };
  }, [hasEntered]);

  // Allow Navbar "About" / "Services" (or /?view=about | /?view=services) to enter the Smart Home view and scroll down
  useEffect(() => {
    const enterAndScrollTo = (elementId: string, offset = 0) => {
      setIsLoading(false);
      setSkipWalkthrough(true);
      setHasEntered(true);
      setIsInsideHouse(true);
      const minY = getEffectiveMaxScroll();
      if (window.scrollY < minY) {
        window.scrollTo(0, minY);
      }
      window.setTimeout(() => {
        const target = document.getElementById(elementId);
        if (!target) return;
        const startY = window.scrollY;
        const targetY = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - offset
        );
        const distance = targetY - startY;
        if (Math.abs(distance) < 4) return;
        const duration = 1500;
        let startTime: number | null = null;
        const easeInOutCubic = (t: number) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const step = (now: number) => {
          if (startTime === null) startTime = now;
          const p = Math.min(1, (now - startTime) / duration);
          window.scrollTo(0, startY + distance * easeInOutCubic(p));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, 120);
    };

    const enterAndScrollToAbout = () => enterAndScrollTo("about-section");
    const enterAndScrollToServices = () => enterAndScrollTo("services-section", 24);
    const enterAndGoHome = () => {
      setIsLoading(false);
      setSkipWalkthrough(true);
      setHasEntered(true);
      setIsInsideHouse(true);
      const minY = getEffectiveMaxScroll();
      window.scrollTo({ top: minY, behavior: "smooth" });
    };

    if (typeof window !== "undefined") {
      const view = new URLSearchParams(window.location.search).get("view");
      if (view === "about") {
        enterAndScrollToAbout();
      } else if (view === "services") {
        enterAndScrollToServices();
      } else if (view === "home") {
        enterAndGoHome();
      }
    }

    window.addEventListener("ktc:openAbout", enterAndScrollToAbout);
    window.addEventListener("ktc:openServices", enterAndScrollToServices);
    window.addEventListener("ktc:openHome", enterAndGoHome);
    return () => {
      window.removeEventListener("ktc:openAbout", enterAndScrollToAbout);
      window.removeEventListener("ktc:openServices", enterAndScrollToServices);
      window.removeEventListener("ktc:openHome", enterAndGoHome);
    };
  }, []);

  // Trigger door entry only when pressing Enter (or clicking the door) on the final facade
  useEffect(() => {
    if (!isFinalFacade || hasEntered) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        setHasEntered(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFinalFacade, hasEntered]);

  return (
    <div className="w-full min-h-screen touch-pan-y select-none">
      {isLoading && (
        <FrameLoader
          frameCount={146}
          startFrame={1}
          endFrame={146}
          onComplete={() => setIsLoading(false)}
        />
      )}

      <AnimatePresence>
        {isFinalFacade && <Navbar />}
      </AnimatePresence>

      <ScrollCanvas
        onFrameChange={setCurrentFrame}
        style={{
          filter: canvasBlur > 0 ? `blur(${canvasBlur.toFixed(2)}px)` : "none",
          opacity: canvasOpacity,
          transition: "filter 0.12s ease-out, opacity 0.12s ease-out",
          willChange: "filter, opacity",
        }}
      />

      {/* High-quality remaster of the final facade, crossfaded over the last video frames */}
      {!isLoading && (
        <motion.img
          src={
            isMobilePortrait
              ? "/assets/transition/villa-final-hq-mobile.webp"
              : "/assets/transition/villa-final-hq.webp"
          }
          alt="FIRST-EB Residence"
          initial={false}
          animate={{ opacity: currentFrame >= 138 ? 1 : 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="fixed inset-0 z-[1] w-full h-full object-cover pointer-events-none"
        />
      )}

      {/* Door entry badge on final facade */}
      {isFinalFacade && !hasEntered && (
        <div className="fixed inset-0 z-20 pointer-events-none flex items-center justify-center overflow-hidden">
          <div
            className={`relative min-w-full min-h-full shrink-0 ${
              isMobilePortrait ? "aspect-[9/16]" : "aspect-video"
            }`}
          >
            <motion.button
              type="button"
              aria-label="Step inside"
              onClick={() => {
                setHasEntered(true);
              }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover="hover"
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`group pointer-events-auto cursor-pointer absolute -translate-x-1/2 -translate-y-1/2 h-24 w-24 sm:h-28 sm:w-28 rounded-full ${
                isMobilePortrait
                  ? "left-[50.1%] top-[57.9%]"
                  : "left-[47.6%] top-[59%]"
              }`}
            >
              {/* Rotating circular label */}
              <motion.svg
                viewBox="0 0 100 100"
                style={{ direction: "ltr" }}
                className="absolute inset-0 h-full w-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, ease: "linear", repeat: Infinity }}
              >
                <defs>
                  <path id="door-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text
                  className="fill-[#f6f2ea] uppercase"
                  style={
                    isAr
                      ? { fontSize: "7.8px", letterSpacing: "0px" }
                      : { fontSize: "7.4px", letterSpacing: "0.24em" }
                  }
                >
                  <textPath href="#door-circle" startOffset="0%">
                    {isAr
                      ? "ادخل · مقر FIRST-EB · ادخل · مقر FIRST-EB · ادخل · مقر FIRST-EB · "
                      : "Step Inside · FIRST-EB Residence · "}
                  </textPath>
                </text>
              </motion.svg>

              {/* Flashing gold dot */}
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-4 w-4 items-center justify-center">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#DF9926]/70 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#DF9926] shadow-[0_0_12px_rgba(223,153,38,0.9)] transition-transform duration-300 group-hover:scale-125" />
              </span>
            </motion.button>
          </div>
        </div>
      )}

      {/* GTA-style POV iPhone Security Camera Viewer */}
      <SecurityPhoneModal
        open={isSecurityOpen}
        onClose={() => setIsSecurityOpen(false)}
      />

      {/* Door-opening frame + FPV walkthrough frames (triggered by Enter or door click) */}
      {hasEntered && (
        <EnterWalkthrough
          hideOverlayText={isSecurityOpen}
          isMobilePortrait={isMobilePortrait}
          skipToEnd={skipWalkthrough}
          onInsideChange={setIsInsideHouse}
          onOpenSecurity={() => setIsSecurityOpen(true)}
          onClose={() => {
            setSkipWalkthrough(false);
            setIsInsideHouse(false);
            setIsSecurityOpen(false);
            setHasEntered(false);
          }}
        />
      )}

      <main className="relative z-10">
        {!isLoading && (
          <AnimatePresence mode="wait">
            {showIntroTitle ? (
              <motion.div
                key="intro-ktc"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-0 z-10 pointer-events-none flex flex-col items-center justify-center text-center px-6"
              >
                <h1
                  dir="ltr"
                  className="text-5xl sm:text-8xl md:text-9xl font-bold tracking-[0.22em] text-[#f6f2ea] [text-shadow:0_6px_32px_rgba(0,0,0,0.85)]"
                >
                  FIRST-EB
                </h1>
                <div className="mt-3 flex items-center gap-2.5 sm:gap-3">
                  <span className="h-px w-6 sm:w-8 bg-[#DF9926]" />
                  <p className="text-[10px] sm:text-sm md:text-base font-semibold uppercase tracking-[0.22em] sm:tracking-[0.38em] text-[#DF9926] [text-shadow:0_2px_16px_rgba(0,0,0,0.9)]">
                    {isAr ? "فيرست إليمنت بيلدرز" : "First Element Builders"}
                  </p>
                  <span className="h-px w-6 sm:w-8 bg-[#DF9926]" />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="next-headline"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed bottom-6 left-5 right-5 sm:bottom-10 z-10 pointer-events-none max-w-2xl ${
                  isAr
                    ? "sm:right-12 sm:left-auto md:right-16 text-right"
                    : "sm:left-12 sm:right-auto md:left-16 text-left"
                }`}
              >
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <span className="h-[1.5px] w-6 sm:w-9 shrink-0 bg-[#f3b64a] shadow-[0_1px_8px_rgba(0,0,0,1)]" />
                    <p className="text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.2em] sm:tracking-[0.35em] text-[#f3b64a] [text-shadow:0_2px_12px_rgba(0,0,0,1),0_0_24px_rgba(0,0,0,0.9)]">
                      {isAr
                        ? "تصميم  •  مقاولات  •  أثاث  •  حياة ذكية"
                        : "DESIGN  •  CONTRACTING  •  FURNITURE  •  SMART LIVING"}
                    </p>
                  </div>
                  <h2 className="text-[28px] sm:text-5xl md:text-6xl font-light tracking-tight text-[#f6f2ea] leading-[1.12] [text-shadow:0_4px_24px_rgba(0,0,0,0.95)]">
                    {isAr ? (
                      <>
                        هيكل <span className="font-semibold text-white">متقن.</span>{" "}
                        <br />
                        تصميم <span className="italic font-normal text-[#DF9926]">مثالي.</span>
                      </>
                    ) : (
                      <>
                        Structure <span className="font-semibold text-white">Refined.</span>{" "}
                        <br />
                        Design <span className="italic font-normal text-[#DF9926]">Perfected.</span>
                      </>
                    )}
                  </h2>
                  <p className="text-xs sm:text-base md:text-lg text-[#f6f2ea]/90 font-light leading-relaxed [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                    {isAr
                      ? "عمارة متكاملة، ومقاولات عامة، وأثاث مخصص مدعوم بحياة منزلية ذكية وسلسة."
                      : "End-to-end architecture, general contracting, and custom furniture enhanced with effortless smart-home living."}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {!isLoading && showIntroTitle && (
          <div
            className={`fixed bottom-6 z-10 pointer-events-none flex items-center gap-2 ${
              isAr ? "left-6 sm:left-12" : "right-6 sm:right-12"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#DF9926] animate-pulse" />
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#f6f2ea]/85 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]">
              {isAr ? "مرر للاستكشاف" : "Scroll to explore"}
            </p>
          </div>
        )}

        <AnimationSpacer frames={146} pxPerFrame={20} />
      </main>

      {!isLoading && hasEntered && isInsideHouse && <AboutSection />}
    </div>
  );
}
