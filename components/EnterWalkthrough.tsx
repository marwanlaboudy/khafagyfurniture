"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import VdpModal from "@/components/VdpModal";
import AutomatedGatesModal from "@/components/AutomatedGatesModal";

export const BRIDGE_FRAMES = 36;
export const WALKTHROUGH_START_FRAME = 13; // Skip first 12 walkthrough frames
export const WALKTHROUGH_FRAMES = 106; // frame-0013 through frame-0118
export const AFTER_WALKTHROUGH_FRAMES = 74; // public/assets/after-walkthrough/frame-0001..0074
export const TOTAL_ENTER_FRAMES =
  BRIDGE_FRAMES + WALKTHROUGH_FRAMES + AFTER_WALKTHROUGH_FRAMES; // 216 frames
export const MOBILE_ENTER_FRAMES = 176; // public/assets/enter-walkthrough-mobile/frame-0001..0176
const CROSSFADE_FRAMES = 12; // ~0.4s smooth opacity fade from last bridge frame into walkthrough
const PLAYBACK_FPS = 30;

export function getEnterFrameSrc(index: number, isMobile = false): string {
  if (isMobile) {
    const label = String(index + 1).padStart(4, "0");
    return `/assets/enter-walkthrough-mobile/frame-${label}.webp`;
  }
  if (index < BRIDGE_FRAMES) {
    const label = String(index + 1).padStart(4, "0");
    return `/assets/transition/bridge-${label}.webp`;
  }
  if (index < BRIDGE_FRAMES + WALKTHROUGH_FRAMES) {
    const label = String(
      index - BRIDGE_FRAMES + WALKTHROUGH_START_FRAME
    ).padStart(4, "0");
    return `/assets/enter-walkthrough/frame-${label}.webp`;
  }
  const label = String(
    index - BRIDGE_FRAMES - WALKTHROUGH_FRAMES + 1
  ).padStart(4, "0");
  return `/assets/after-walkthrough/frame-${label}.webp`;
}

interface EnterWalkthroughProps {
  onClose?: () => void;
  onInsideChange?: (inside: boolean) => void;
  onOpenSecurity?: () => void;
  hideOverlayText?: boolean;
  isMobilePortrait?: boolean;
  skipToEnd?: boolean;
}

export default function EnterWalkthrough({
  onClose,
  onInsideChange,
  onOpenSecurity,
  hideOverlayText = false,
  isMobilePortrait = false,
  skipToEnd = false,
}: EnterWalkthroughProps) {
  const { isAr } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const [stage, setStage] = useState<"playing" | "done" | "reversing">(
    skipToEnd ? "done" : "playing"
  );
  const [firstDrawn, setFirstDrawn] = useState(skipToEnd);
  const [isInsideHouse, setIsInsideHouse] = useState(skipToEnd);
  const [showSmartHome, setShowSmartHome] = useState(false);
  const [showVdp, setShowVdp] = useState(false);
  const [showGates, setShowGates] = useState(false);
  const [lightsOn, setLightsOn] = useState(true);
  const [aboutScrollFade, setAboutScrollFade] = useState(1);
  const [isCoveredByAbout, setIsCoveredByAbout] = useState(false);
  const isCoveredByAboutRef = useRef(false);
  const [voiceCommand, setVoiceCommand] = useState<{ text: string; key: number } | null>(null);
  const voiceSwitchTimerRef = useRef<number | null>(null);
  const voiceHideTimerRef = useRef<number | null>(null);

  // Subtle 3D cursor parallax (Vizcom-style) once inside the final room
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const springCfg = { stiffness: 110, damping: 22, mass: 0.6 };
  const parallaxX = useSpring(rawX, springCfg);
  const parallaxY = useSpring(rawY, springCfg);
  const rotateX = useSpring(rawRotX, springCfg);
  const rotateY = useSpring(rawRotY, springCfg);

  useEffect(() => {
    if (stage !== "done" || isMobilePortrait || window.innerWidth < 768) {
      rawX.set(0);
      rawY.set(0);
      rawRotX.set(0);
      rawRotY.set(0);
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || isCoveredByAboutRef.current) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      rawX.set(-nx * 12);
      rawY.set(-ny * 9);
      rawRotY.set(nx * 1.8);
      rawRotX.set(-ny * 1.5);
    };

    const handlePointerLeave = () => {
      rawX.set(0);
      rawY.set(0);
      rawRotX.set(0);
      rawRotY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, rawX, rawY, rawRotX, rawRotY]);
  const firstDrawnRef = useRef(false);
  const isInsideHouseRef = useRef(false);
  const onCloseRef = useRef(onClose);
  const onInsideChangeRef = useRef(onInsideChange);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    onInsideChangeRef.current = onInsideChange;
  }, [onInsideChange]);

  useEffect(() => {
    if (skipToEnd) {
      setStage("done");
      setFirstDrawn(true);
      setIsInsideHouse(true);
      isInsideHouseRef.current = true;
      onInsideChangeRef.current?.(true);
    }
  }, [skipToEnd]);

  // Preload / attach cached bridge + walkthrough frames + HQ final & lights-off images
  useEffect(() => {
    if (isMobilePortrait) {
      const lightsOnImg = new window.Image();
      lightsOnImg.src = "/images/interior-lights-on-mobile.webp";
      lightsOnImg.decode?.().catch(() => {});
    }
    const lightsOffImg = new window.Image();
    lightsOffImg.src = isMobilePortrait
      ? "/images/interior-lights-off-mobile.jpg"
      : "/images/interior-lights-off.jpg";
    lightsOffImg.decode?.().catch(() => {});

    const totalFrames = isMobilePortrait ? MOBILE_ENTER_FRAMES : TOTAL_ENTER_FRAMES;
    const win = window as Window & {
      __ktcWalkthroughCache?: HTMLImageElement[];
      __ktcWalkthroughCacheMobile?: HTMLImageElement[];
    };
    const existing = isMobilePortrait
      ? win.__ktcWalkthroughCacheMobile
      : win.__ktcWalkthroughCache;

    if (Array.isArray(existing) && existing.length === totalFrames) {
      framesRef.current = existing;
      return;
    }

    const frames = new Array<HTMLImageElement>(totalFrames);
    if (isMobilePortrait) {
      win.__ktcWalkthroughCacheMobile = frames;
    } else {
      win.__ktcWalkthroughCache = frames;
    }
    framesRef.current = frames;

    for (let i = 0; i < totalFrames; i++) {
      const img = new window.Image();
      img.src = getEnterFrameSrc(i, isMobilePortrait);
      img.onload = () => {
        frames[i] = img;
        img.decode?.().catch(() => {});
      };
    }
  }, [isMobilePortrait]);

  // Play all walkthrough frames forward or backward
  useEffect(() => {
    if (stage !== "playing" && stage !== "reversing") return;
    const reverse = stage === "reversing";
    const totalFrames = isMobilePortrait ? MOBILE_ENTER_FRAMES : TOTAL_ENTER_FRAMES;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.resetTransform?.();
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawCoverImage = (image: HTMLImageElement, alpha = 1) => {
      const lw = window.innerWidth;
      const lh = window.innerHeight;
      const canvasRatio = lw / lh;
      const imgW = image.naturalWidth || 1920;
      const imgH = image.naturalHeight || 1080;
      const imgRatio = imgW / imgH;

      let dw = lw;
      let dh = lh;
      let ox = 0;
      let oy = 0;

      if (canvasRatio > imgRatio) {
        dh = lw / imgRatio;
        oy = (lh - dh) / 2;
      } else {
        dw = lh * imgRatio;
        ox = (lw - dw) / 2;
      }

      ctx.globalAlpha = alpha;
      ctx.drawImage(image, ox, oy, dw, dh);
      ctx.globalAlpha = 1;
    };

    const drawFrame = (index: number) => {
      const frames = framesRef.current;
      let img = frames[index];
      if (!img || !img.complete) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const prev = frames[index - offset];
          if (prev && prev.complete) {
            img = prev;
            break;
          }
          const next = frames[index + offset];
          if (next && next.complete) {
            img = next;
            break;
          }
        }
      }
      if (!img || !img.complete) return;

      const lw = window.innerWidth;
      const lh = window.innerHeight;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, lw, lh);
      drawCoverImage(img, 1);

      // Slowly fade out the last transition frame (bridge-0036) over the start of the walkthrough (desktop only)
      if (!isMobilePortrait && index >= BRIDGE_FRAMES && index < BRIDGE_FRAMES + CROSSFADE_FRAMES) {
        const lastBridgeImg = frames[BRIDGE_FRAMES - 1];
        if (lastBridgeImg && lastBridgeImg.complete) {
          const t = (index - BRIDGE_FRAMES + 1) / (CROSSFADE_FRAMES + 1);
          const smooth = t * t * (3 - 2 * t);
          drawCoverImage(lastBridgeImg, 1 - smooth);
        }
      }

      if (!firstDrawnRef.current) {
        firstDrawnRef.current = true;
        setFirstDrawn(true);
      }
    };

    let rafId = 0;
    const startTime = performance.now();
    const frameInterval = 1000 / PLAYBACK_FPS;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const step = Math.min(
        totalFrames - 1,
        Math.floor(elapsed / frameInterval)
      );
      const frameIdx = reverse ? totalFrames - 1 - step : step;
      drawFrame(frameIdx);

      const insideNow = isMobilePortrait
        ? frameIdx >= 95
        : frameIdx >= BRIDGE_FRAMES + 25;
      if (insideNow !== isInsideHouseRef.current) {
        isInsideHouseRef.current = insideNow;
        setIsInsideHouse(insideNow);
        onInsideChangeRef.current?.(insideNow);
      }

      if (step < totalFrames - 1) {
        rafId = requestAnimationFrame(tick);
      } else if (reverse) {
        onCloseRef.current?.();
      } else {
        setStage("done");
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [stage, isMobilePortrait]);

  // Fade out interior overlay copy/buttons when scrolling down into #about-section, fade back in on scroll up
  useEffect(() => {
    const updateFade = () => {
      const aboutEl = document.getElementById("about-section");
      if (!aboutEl) {
        setAboutScrollFade(1);
        if (isCoveredByAboutRef.current) {
          isCoveredByAboutRef.current = false;
          setIsCoveredByAbout(false);
        }
        return;
      }
      const rect = aboutEl.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh * 0.3)));
      setAboutScrollFade(1 - progress);
      const covered = rect.top <= 0;
      if (covered !== isCoveredByAboutRef.current) {
        isCoveredByAboutRef.current = covered;
        setIsCoveredByAbout(covered);
      }
    };

    updateFade();
    window.addEventListener("scroll", updateFade, { passive: true });
    window.addEventListener("resize", updateFade);
    return () => {
      window.removeEventListener("scroll", updateFade);
      window.removeEventListener("resize", updateFade);
    };
  }, [isInsideHouse]);

  // Cleanup voice timers and speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (voiceSwitchTimerRef.current) window.clearTimeout(voiceSwitchTimerRef.current);
      if (voiceHideTimerRef.current) window.clearTimeout(voiceHideTimerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const playChime = (turningOn: boolean) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const freqs = turningOn ? [523.25, 659.25] : [659.25, 440];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.06, now + idx * 0.11 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.26);
      });

      window.setTimeout(() => {
        ctx.close().catch(() => {});
      }, 600);
    } catch {
      // Ignore audio context restrictions
    }
  };

  const handleSetLights = (nextLightsOn: boolean) => {
    const phrase = nextLightsOn ? "Switch on the lights" : "Switch off the lights";

    if (voiceSwitchTimerRef.current) window.clearTimeout(voiceSwitchTimerRef.current);
    if (voiceHideTimerRef.current) window.clearTimeout(voiceHideTimerRef.current);

    setVoiceCommand({ text: phrase, key: Date.now() });
    playChime(nextLightsOn);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice =
        voices.find(
          (v) =>
            /en/i.test(v.lang) &&
            /(samantha|victoria|karen|serena|zira|female|google us english|google uk english female)/i.test(
              v.name
            )
        ) || voices.find((v) => /en/i.test(v.lang));
      if (preferredVoice) utterance.voice = preferredVoice;
      utterance.rate = 0.98;
      utterance.pitch = 1.08;
      utterance.volume = 1;
      window.speechSynthesis.speak(utterance);
    }

    voiceSwitchTimerRef.current = window.setTimeout(() => {
      setLightsOn(nextLightsOn);
    }, 550);

    voiceHideTimerRef.current = window.setTimeout(() => {
      setVoiceCommand(null);
    }, 1850);
  };

  return (
    <div
      style={{ visibility: isCoveredByAbout ? "hidden" : "visible" }}
      className="fixed inset-0 z-40 overflow-hidden bg-[#0D0D0D]"
    >
      {/* 3D cursor-reactive scene wrapper on desktop; fixed photo on mobile */}
      <motion.div
        initial={false}
        animate={{ scale: stage === "done" && !isMobilePortrait ? 1.09 : 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={
          isMobilePortrait
            ? undefined
            : {
                x: parallaxX,
                y: parallaxY,
                rotateX,
                rotateY,
                transformPerspective: 1200,
              }
        }
        className="fixed inset-0 w-full h-full will-change-transform"
      >
        {/* Walkthrough canvas */}
        <motion.canvas
          ref={canvasRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: firstDrawn ? 1 : 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-0 w-full h-full pointer-events-none"
        />

        {/* Crisp native final lights-on frame once playback finishes */}
        {stage === "done" && (
          <img
            src={
              isMobilePortrait
                ? "/images/interior-lights-on-mobile.webp"
                : "/assets/after-walkthrough/frame-0074.webp"
            }
            alt="FIRST-EB Residence interior"
            decoding="sync"
            loading="eager"
            className="fixed inset-0 w-full h-full object-cover pointer-events-none"
          />
        )}

        {/* Lights-off interior image crossfaded smoothly over the final frame */}
        <motion.img
          src={
            isMobilePortrait
              ? "/images/interior-lights-off-mobile.jpg"
              : "/images/interior-lights-off.jpg"
          }
          alt="FIRST-EB Residence with lights closed"
          decoding="sync"
          loading="eager"
          initial={false}
          animate={{ opacity: stage === "done" && !lightsOn ? 1 : 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: "opacity" }}
          className="fixed inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Soft golden lighting around the person standing on the right */}
        {stage === "done" && !hideOverlayText && (
          <div className="fixed inset-0 z-10 pointer-events-none flex items-center justify-center overflow-hidden">
            <div
              className={`relative min-w-full min-h-full shrink-0 ${
                isMobilePortrait ? "aspect-[9/16]" : "aspect-video"
              }`}
            >
              <motion.button
                type="button"
                aria-label="Try Smart Lighting"
                onClick={() => setShowSmartHome((v) => !v)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className={`group pointer-events-auto cursor-pointer absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center focus:outline-none ${
                  isMobilePortrait
                    ? "left-[88.6%] top-[52.7%] w-[14%] h-[23%]"
                    : "left-[77.1%] top-[60.2%] w-[5.8%] h-[27.5%]"
                }`}
              >
                {/* Soft warm pulsing halo tightly following her silhouette */}
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.97, 1.04, 0.97] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-[50%] blur-md"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 48%, rgba(223,153,38,0.55) 0%, rgba(223,153,38,0.22) 48%, transparent 72%)",
                  }}
                />
              </motion.button>

              {/* On-screen voice speech bubble as if she spoke the command */}
              <AnimatePresence>
                {voiceCommand && (
                  <motion.div
                    key={voiceCommand.key}
                    initial={{ opacity: 0, y: 8, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={`pointer-events-none absolute -translate-y-full flex flex-col ${
                      isMobilePortrait
                        ? "right-10 top-[39%] items-end"
                        : "left-[77.1%] top-[41%] -translate-x-1/2 items-center"
                    }`}
                  >
                    <div className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap rounded-2xl border border-[#DF9926]/70 bg-[#0D0D0D]/90 backdrop-blur-xl px-3.5 sm:px-4 py-2 text-xs font-medium text-[#f6f2ea] shadow-[0_10px_32px_rgba(0,0,0,0.75)]">
                      <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((bar) => (
                          <motion.span
                            key={bar}
                            animate={{ height: ["30%", "100%", "40%", "85%", "30%"] }}
                            transition={{
                              duration: 0.7,
                              repeat: Infinity,
                              delay: bar * 0.1,
                              ease: "easeInOut",
                            }}
                            className="w-[2.5px] rounded-full bg-[#DF9926]"
                          />
                        ))}
                      </span>
                      <span className="tracking-wide">&ldquo;{voiceCommand.text}&rdquo;</span>
                    </div>
                    <div
                      className={`h-2.5 w-2.5 -mt-1.5 rotate-45 border-r border-b border-[#DF9926]/70 bg-[#0D0D0D]/90 ${
                        isMobilePortrait ? "mr-4" : ""
                      }`}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </motion.div>

      {/* Interior furniture curation copy — fades out when Smart Lighting, VDP, or Security is open */}
      <AnimatePresence>
        {isInsideHouse && !hideOverlayText && !showSmartHome && !showVdp && (
          <>
            {/* Mobile bottom gradient scrim for crisp editorial legibility */}
            <motion.div
              key="interior-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: aboutScrollFade }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-0 bottom-0 h-[46vh] bg-gradient-to-t from-black/90 via-black/55 to-transparent pointer-events-none z-20 sm:hidden"
            />
            <motion.div
              key="interior-furniture-copy"
              initial={{ opacity: 0, y: 18 }}
              animate={{
                opacity: aboutScrollFade,
                y: (1 - aboutScrollFade) * -14,
              }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`fixed bottom-7 left-5 right-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-30 pointer-events-none max-w-2xl ${
                isAr
                  ? "sm:right-12 sm:left-auto md:right-16 text-right"
                  : "sm:left-12 sm:right-auto md:left-16 text-left"
              }`}
            >
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="h-px w-6 sm:w-9 shrink-0 bg-[#DF9926] shadow-[0_1px_6px_rgba(0,0,0,0.9)]" />
                  <p className="text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.22em] sm:tracking-[0.35em] text-[#f6f2ea]/90 [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                    {isAr ? "انتقاء داخلي" : "Interior Curation"}
                  </p>
                </div>
                <h2 className="font-serif text-[36px] sm:text-5xl md:text-6xl font-light tracking-tight text-[#f6f2ea] leading-[1.06] [text-shadow:0_4px_24px_rgba(0,0,0,0.95)]">
                  {isAr ? (
                    <>
                      كل قطعة،
                      <br />
                      <span className="italic font-normal text-[#DF9926]">
                        مختارة بعناية.
                      </span>
                    </>
                  ) : (
                    <>
                      Every Piece,
                      <br />
                      <span className="italic font-normal text-[#DF9926]">
                        Perfectly Chosen.
                      </span>
                    </>
                  )}
                </h2>
                <p className="text-xs sm:text-base md:text-lg text-[#f6f2ea]/85 font-light leading-relaxed max-w-md sm:max-w-xl [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                  {isAr
                    ? "أثاث منتقى بعناية وتصاميم داخلية خالدة، مصممة لتناسب أسلوب حياتك."
                    : "Thoughtfully curated furniture and timeless interiors, designed around the way you live."}
                </p>
              </div>

              {/* Action buttons under the text */}
              <div
                className={`mt-4 sm:mt-6 flex flex-wrap items-start gap-3 ${
                  aboutScrollFade < 0.15 ? "pointer-events-none" : "pointer-events-auto"
                }`}
              >
                <div className="flex flex-col items-start gap-2.5">
                  {onOpenSecurity && (
                    <button
                      type="button"
                      onClick={onOpenSecurity}
                      className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#141210]/85 backdrop-blur-xl px-4 py-2.5 sm:px-5 sm:py-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#f6f2ea] shadow-[0_8px_30px_rgba(0,0,0,0.45)] hover:border-[#DF9926]/60 hover:bg-[#1e1a15]/90 transition cursor-pointer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5 text-[#DF9926]"
                        aria-hidden="true"
                      >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                      {isAr ? "الأمان" : "Security"}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setShowSmartHome(false);
                      setShowVdp(true);
                    }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#141210]/85 backdrop-blur-xl px-4 py-2.5 sm:px-5 sm:py-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#f6f2ea] shadow-[0_8px_30px_rgba(0,0,0,0.45)] hover:border-[#DF9926]/60 hover:bg-[#1e1a15]/90 transition cursor-pointer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 text-[#DF9926]"
                      aria-hidden="true"
                    >
                      <rect x="6" y="2" width="12" height="20" rx="2" />
                      <circle cx="12" cy="9" r="2.2" />
                      <path d="M10 16h4" />
                    </svg>
                    {isAr ? "إنتركم مرئي (VDP)" : "VDP"}
                  </button>
                </div>

                <div className="flex flex-col items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShowVdp(false);
                      setShowGates(false);
                      setShowSmartHome((v) => !v);
                    }}
                    className={`inline-flex items-center gap-2.5 rounded-full border backdrop-blur-xl px-4 py-2.5 sm:px-5 sm:py-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] transition cursor-pointer ${
                      showSmartHome
                        ? "border-[#DF9926] bg-[#2e2211]/90 text-[#DF9926] shadow-[0_0_24px_rgba(223,153,38,0.28)]"
                        : "border-[#DF9926]/70 bg-[#261c0f]/80 text-[#DF9926] shadow-[0_0_18px_rgba(223,153,38,0.16)] hover:border-[#DF9926] hover:bg-[#2e2211]/90"
                    }`}
                  >
                    <span className="relative flex h-3 w-3 items-center justify-center" aria-hidden="true">
                      <span className="absolute inset-0 rounded-full bg-[#DF9926]/30 animate-ping" />
                      <span className="relative h-2 w-2 rounded-full bg-[#DF9926] shadow-[0_0_8px_rgba(223,153,38,0.9)]" />
                    </span>
                    {isAr ? "جرّب الإضاءة الذكية" : "Try Smart Lighting"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowSmartHome(false);
                      setShowVdp(false);
                      setShowGates(true);
                    }}
                    className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#141210]/85 backdrop-blur-xl px-4 py-2.5 sm:px-5 sm:py-2.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#f6f2ea] shadow-[0_8px_30px_rgba(0,0,0,0.45)] hover:border-[#DF9926]/60 hover:bg-[#1e1a15]/90 transition cursor-pointer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-3.5 w-3.5 text-[#DF9926]"
                      aria-hidden="true"
                    >
                      <path d="M3 20V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14" />
                      <path d="M3 12h18" />
                      <path d="M9 4v16" />
                      <path d="M15 4v16" />
                    </svg>
                    {isAr ? "البوابات الآلية" : "Automated Gates"}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Smart Home editorial copy — fades in when Smart Home panel is open */}
      <AnimatePresence>
        {isInsideHouse && !hideOverlayText && showSmartHome && (
          <>
            {/* Mobile top gradient scrim so Smart Home copy stays crisp over bright ceiling/walls */}
            <motion.div
              key="smart-home-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: aboutScrollFade }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="fixed inset-x-0 top-0 h-[46vh] bg-gradient-to-b from-black/85 via-black/55 to-transparent pointer-events-none z-20 sm:hidden"
            />
            <motion.div
              key="smart-home-copy"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: aboutScrollFade, y: (1 - aboutScrollFade) * -14 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className={`fixed top-20 left-5 right-5 sm:top-1/2 sm:-translate-y-1/2 z-30 pointer-events-none max-w-md sm:max-w-lg ${
                isAr
                  ? "sm:right-12 sm:left-auto md:right-16 text-right"
                  : "sm:left-12 sm:right-auto md:left-16 text-left"
              }`}
            >
              <div className="space-y-2 sm:space-y-3">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="h-px w-6 sm:w-9 shrink-0 bg-[#DF9926] shadow-[0_1px_6px_rgba(0,0,0,0.9)]" />
                  <p className="text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.22em] sm:tracking-[0.35em] text-[#f3b64a] [text-shadow:0_2px_12px_rgba(0,0,0,1)]">
                    {isAr ? "FIRST-EB · الإضاءة الذكية" : "FIRST-EB · Smart Lighting"}
                  </p>
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-[#f6f2ea] leading-[1.08] [text-shadow:0_4px_24px_rgba(0,0,0,1)]">
                  {isAr ? (
                    <>
                      تحكم سلس،
                      <br />
                      <span className="italic font-normal text-[#f3b64a]">
                        بالصوت.
                      </span>
                    </>
                  ) : (
                    <>
                      Effortless Control,
                      <br />
                      <span className="italic font-normal text-[#f3b64a]">
                        By Voice.
                      </span>
                    </>
                  )}
                </h2>
                <p className="text-xs sm:text-base text-[#f6f2ea]/95 font-light leading-relaxed [text-shadow:0_2px_14px_rgba(0,0,0,1)]">
                  {isAr
                    ? "تحكم في الإضاءة والأجواء ومساحات المعيشة بسلاسة تامة وبأقل مجهود."
                    : "Command your lighting, ambiance, and living spaces seamlessly—giving you complete managing control with the lowest effort."}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Interactive Smart Home panel when pressing on the person */}
      <AnimatePresence>
        {showSmartHome && !hideOverlayText && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed bottom-[max(1.75rem,calc(env(safe-area-inset-bottom)+1rem))] left-3 right-3 sm:bottom-24 z-40 sm:w-[420px] max-w-[calc(100vw-1.5rem)] rounded-2xl border border-white/15 bg-[#161310]/90 backdrop-blur-2xl p-3.5 sm:p-6 text-[#f6f2ea] shadow-[0_20px_60px_rgba(0,0,0,0.65)] space-y-3 sm:space-y-5 ${
              isAr ? "sm:right-auto sm:left-8" : "sm:left-auto sm:right-8"
            }`}
          >
            <button
              type="button"
              onClick={() => setShowSmartHome(false)}
              aria-label="Close smart lighting controls"
              className="absolute -top-3 -right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f6f2ea]/40 bg-[#DF9926] text-[#14110e] shadow-[0_6px_20px_rgba(0,0,0,0.65)] hover:bg-[#eab04a] transition cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#DF9926]">
                {isAr ? "FIRST-EB الإضاءة الذكية" : "FIRST-EB Smart Lighting"}
              </p>
              <h3 className="mt-1 text-base sm:text-lg font-medium text-white">
                {isAr ? "التحكم في مساحة المعيشة" : "Living Space Control"}
              </h3>
            </div>

            {/* Lights Control Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={lightsOn}
              aria-label={isAr ? "تبديل الإضاءة" : "Toggle lights"}
              onClick={() => handleSetLights(!lightsOn)}
              className={`w-full flex items-center justify-between gap-3 rounded-xl border px-3.5 sm:px-4 py-3 sm:py-3.5 transition cursor-pointer ${
                lightsOn
                  ? "border-[#DF9926] bg-[#DF9926]/15 text-white shadow-[0_0_24px_rgba(223,153,38,0.28)]"
                  : "border-white/15 bg-white/[0.06] text-white/85 hover:border-white/30 hover:bg-white/10"
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 transition-colors ${
                    lightsOn ? "text-[#DF9926]" : "text-white/55"
                  }`}
                  aria-hidden="true"
                >
                  {lightsOn && (
                    <path d="M12 2v1M4.93 4.93l.7.7M2 12h1M21 12h1M18.37 5.63l.7-.7" />
                  )}
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path
                    fill={lightsOn ? "currentColor" : "none"}
                    d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"
                  />
                </svg>
                <span className="text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.14em] truncate">
                  {lightsOn
                    ? isAr
                      ? "تشغيل الإضاءة"
                      : "Switch On The Lights"
                    : isAr
                      ? "إطفاء الإضاءة"
                      : "Switch Off The Lights"}
                </span>
              </span>

              <span className="flex items-center gap-2.5 shrink-0">
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                    lightsOn ? "text-[#DF9926]" : "text-white/45"
                  }`}
                >
                  {lightsOn ? (isAr ? "تشغيل" : "ON") : isAr ? "إيقاف" : "OFF"}
                </span>
                <span
                  dir="ltr"
                  className={`relative inline-flex h-6 w-11 items-center rounded-full border transition-colors duration-200 ${
                    lightsOn
                      ? "border-[#DF9926] bg-[#DF9926]"
                      : "border-white/20 bg-white/15"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full shadow-sm transition-transform duration-200 ${
                      lightsOn
                        ? "translate-x-6 bg-[#14110e]"
                        : "translate-x-1 bg-white/80"
                    }`}
                  />
                </span>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Interactive VDP (Video Door Phone) iPhone modal */}
      <VdpModal
        open={isInsideHouse && !hideOverlayText && showVdp}
        onClose={() => setShowVdp(false)}
      />

      {/* Interactive Automated Gates simulator modal */}
      <AutomatedGatesModal
        open={isInsideHouse && !hideOverlayText && showGates}
        onClose={() => setShowGates(false)}
      />
    </div>
  );
}
