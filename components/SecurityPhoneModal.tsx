"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface CameraFeed {
  id: string;
  code: string;
  label: string;
  src: string;
  status: string;
}

const CAMERAS: CameraFeed[] = [
  {
    id: "cam-01",
    code: "CAM 01",
    label: "Front Gate & Facade",
    src: "/assets/transition/villa-final-hq.webp",
    status: "PERIMETER SECURE",
  },
  {
    id: "cam-02",
    code: "CAM 02",
    label: "Backyard, Pool & Terrace",
    src: "/images/cameras/cam-02-pool.jpg",
    status: "POOL CLEAR",
  },
  {
    id: "cam-03",
    code: "CAM 03",
    label: "Driveway & Garage Approach",
    src: "/images/cameras/cam-03-driveway.jpg",
    status: "GATE LOCKED",
  },
  {
    id: "cam-04",
    code: "CAM 04",
    label: "Upper Balcony & Garden",
    src: "/images/cameras/cam-04-balcony.jpg",
    status: "SENSOR ARMED",
  },
  {
    id: "cam-05",
    code: "CAM 05",
    label: "Main Foyer & Entry",
    src: "/assets/enter-walkthrough/frame-0035.webp",
    status: "DOOR LOCKED",
  },
  {
    id: "cam-06",
    code: "CAM 06",
    label: "Living Space & Lounge",
    src: "/assets/after-walkthrough/frame-0074.webp",
    status: "NO MOTION",
  },
];

interface SecurityPhoneModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SecurityPhoneModal({
  open,
  onClose,
}: SecurityPhoneModalProps) {
  const { isAr } = useLanguage();
  const [activeCamIndex, setActiveCamIndex] = useState(0);
  const [isArmed, setIsArmed] = useState(true);
  const [doorsLocked, setDoorsLocked] = useState(true);
  const [clock, setClock] = useState("");

  useEffect(() => {
    if (!open) return;
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const activeCam = CAMERAS[activeCamIndex];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="security-phone-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex flex-col lg:flex-row items-center lg:items-end justify-center lg:justify-center overflow-y-auto bg-black/55 backdrop-blur-[3px] px-3 pt-16 pb-3 sm:px-4 sm:pt-20 sm:pb-6 lg:pt-0 lg:pb-0 gap-2.5 sm:gap-4 lg:gap-0"
          style={{ perspective: 1400 }}
        >
          {/* Faded-in Security & Cameras Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className={`relative lg:fixed lg:bottom-12 z-40 pointer-events-none w-full max-w-md shrink-0 px-2 lg:px-0 ${
              isAr ? "lg:right-16 text-right" : "lg:left-16 text-left"
            }`}
          >
            <div className="space-y-1 sm:space-y-2.5">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="h-px w-5 sm:w-9 bg-[#DF9926] shadow-[0_1px_6px_rgba(0,0,0,0.9)]" />
                <p className="text-[9.5px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.22em] sm:tracking-[0.35em] text-[#DF9926] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                  {isAr ? "FIRST-EB · الأمان الذكي" : "FIRST-EB · Smart Security"}
                </p>
              </div>
              <h2 className="font-serif text-xl sm:text-4xl xl:text-5xl font-light tracking-tight text-[#f6f2ea] leading-[1.08] [text-shadow:0_4px_24px_rgba(0,0,0,0.95)]">
                {isAr ? (
                  <>
                    حماية شاملة.{" "}
                    <span className="italic font-normal text-[#DF9926]">
                      من كل زاوية.
                    </span>
                  </>
                ) : (
                  <>
                    Protected.{" "}
                    <span className="italic font-normal text-[#DF9926]">
                      Every Angle.
                    </span>
                  </>
                )}
              </h2>
              <p className="text-[11px] sm:text-sm xl:text-base text-[#f6f2ea]/90 font-light leading-snug sm:leading-relaxed [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                {isAr
                  ? "ندمج كاميرات أمان ذكية بتصميم أنيق في جميع أنحاء المنزل—لمراقبة كل مدخل وغرفة على مدار الساعة."
                  : "We integrate discreet smart security cameras throughout the residence—keeping every entrance and room monitored for 24/7 peace of mind."}
              </p>
            </div>
          </motion.div>

          {/* GTA-style first-person raised iPhone from bottom-center */}
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 340, opacity: 0, rotateX: 16, scale: 0.92 }}
            animate={{ y: 0, opacity: 1, rotateX: 3, scale: 1 }}
            exit={{ y: 360, opacity: 0, rotateX: 18, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 240, damping: 24 }}
            className="relative w-[268px] sm:w-[355px] rounded-[36px] sm:rounded-[48px] bg-gradient-to-b from-[#2c2c2e] via-[#18181b] to-[#111113] p-[8px] sm:p-[11px] shadow-[0_35px_90px_rgba(0,0,0,0.85),inset_0_0_0_1.5px_rgba(255,255,255,0.22)] select-none shrink-0"
          >
            {/* Side hardware buttons */}
            <span className="absolute -left-[3px] top-20 sm:top-28 h-6 sm:h-8 w-[3px] rounded-l bg-[#3a3a3c]" />
            <span className="absolute -left-[3px] top-28 sm:top-40 h-9 sm:h-12 w-[3px] rounded-l bg-[#3a3a3c]" />
            <span className="absolute -right-[3px] top-24 sm:top-36 h-12 sm:h-16 w-[3px] rounded-r bg-[#3a3a3c]" />

            {/* iPhone Screen */}
            <div className="relative flex flex-col overflow-hidden rounded-[29px] sm:rounded-[38px] bg-[#090a0d] text-[#f6f2ea] border border-white/10">
              {/* Status Bar + Dynamic Island */}
              <div className="relative flex items-center justify-between px-4 sm:px-6 pt-2 sm:pt-3 pb-1 sm:pb-2 text-[9.5px] sm:text-[11px] font-semibold">
                <span>{clock.slice(0, 5) || "23:09"}</span>

                {/* Dynamic Island */}
                <div className="mx-auto flex h-4 sm:h-6 w-20 sm:w-24 items-center justify-between rounded-full bg-black px-2 sm:px-2.5 shadow-inner border border-white/5">
                  <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-[#1a1a2e] ring-1 ring-white/10" />
                </div>

                <div className="flex items-center gap-1 sm:gap-1.5 text-[9px] sm:text-[10px] text-white/80">
                  <span>5G</span>
                  <span className="inline-flex h-2 w-4 sm:h-2.5 sm:w-5 items-center rounded-[3px] border border-white/60 p-[1px]">
                    <span className="h-full w-2.5 sm:w-3.5 rounded-[1px] bg-emerald-400" />
                  </span>
                </div>
              </div>

              {/* App Header */}
              <div className="flex items-center justify-between px-3 sm:px-4 pt-0.5 sm:pt-1 pb-1.5 sm:pb-2.5 border-b border-white/10">
                <div>
                  <p className="text-[8px] sm:text-[9px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#DF9926]">
                    {isAr ? "أمان FIRST-EB" : "FIRST-EB Security"}
                  </p>
                  <h3 className="text-xs sm:text-sm font-medium tracking-wide text-white">
                    {isAr ? "كاميرات الفيلا المباشرة" : "Villa Live Cameras"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Put phone away"
                  className="rounded-full border border-white/15 bg-white/5 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] uppercase tracking-wider text-white/75 hover:bg-white/15 transition cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* Main Live Camera Viewport */}
              <div className="relative mx-2 sm:mx-3 mt-1.5 sm:mt-3 overflow-hidden rounded-xl sm:rounded-2xl border border-white/15 bg-black aspect-video">
                <img
                  src={activeCam.src}
                  alt={activeCam.label}
                  className="h-full w-full object-cover brightness-95 contrast-110"
                />

                {/* Subtle CCTV scanline & vignette */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 1px, transparent 1px, transparent 3px)",
                  }}
                />
                <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(0,0,0,0.85)]" />

                {/* Top CCTV HUD */}
                <div className="absolute inset-x-2.5 top-2 flex items-center justify-between text-[9px] font-mono tracking-wider">
                  <span className="inline-flex items-center gap-1.5 rounded bg-black/65 px-2 py-0.5 text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping" />
                    REC · {activeCam.code}
                  </span>
                  <span className="rounded bg-black/65 px-2 py-0.5 text-emerald-300">
                    4K LIVE
                  </span>
                </div>

                {/* Bottom CCTV HUD */}
                <div className="absolute inset-x-2.5 bottom-2 flex items-center justify-between text-[9px] font-mono">
                  <span className="rounded bg-black/65 px-2 py-0.5 text-white/90">
                    {activeCam.label}
                  </span>
                  <span className="rounded bg-black/65 px-2 py-0.5 text-white/75">
                    {clock}
                  </span>
                </div>
              </div>

              {/* Status Strip */}
              <div className="mx-2 sm:mx-3 mt-1.5 sm:mt-2 flex items-center justify-between rounded-lg sm:rounded-xl bg-white/5 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[9px] sm:text-[10px]">
                <span className="text-white/60">Feed Status</span>
                <span className="font-mono text-emerald-400">
                  {activeCam.status}
                </span>
              </div>

              {/* 6-Camera Switcher Grid */}
              <div className="grid grid-cols-2 gap-1 sm:gap-1.5 px-2 sm:px-3 mt-1.5 sm:mt-2">
                {CAMERAS.map((cam, idx) => {
                  const selected = idx === activeCamIndex;
                  return (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => setActiveCamIndex(idx)}
                      className={`group relative overflow-hidden rounded-lg border text-left transition cursor-pointer ${
                        selected
                          ? "border-[#DF9926] ring-1 ring-[#DF9926]/50"
                          : "border-white/10 opacity-75 hover:opacity-100"
                      }`}
                    >
                      <div className="relative aspect-video w-full bg-black">
                        <img
                          src={cam.src}
                          alt={cam.label}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                        <div className="absolute bottom-1 left-1.5 right-1.5 flex items-center justify-between text-[7.5px]">
                          <span className="font-mono font-semibold text-[#DF9926] shrink-0">
                            {cam.code}
                          </span>
                          <span className="truncate pl-1 text-white/85">
                            {cam.label}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Controls */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2 px-2 sm:px-3 mt-1.5 sm:mt-3">
                <button
                  type="button"
                  onClick={() => setIsArmed((v) => !v)}
                  className={`rounded-lg sm:rounded-xl border px-2 sm:px-3 py-1.5 sm:py-2 text-[8.5px] sm:text-[10px] font-medium uppercase tracking-wider transition cursor-pointer ${
                    isArmed
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                      : "border-white/15 bg-white/5 text-white/70"
                  }`}
                >
                  {isArmed ? "System Armed" : "System Disarmed"}
                </button>
                <button
                  type="button"
                  onClick={() => setDoorsLocked((v) => !v)}
                  className={`rounded-lg sm:rounded-xl border px-2 sm:px-3 py-1.5 sm:py-2 text-[8.5px] sm:text-[10px] font-medium uppercase tracking-wider transition cursor-pointer ${
                    doorsLocked
                      ? "border-[#DF9926]/60 bg-[#DF9926]/15 text-[#DF9926]"
                      : "border-white/15 bg-white/5 text-white/70"
                  }`}
                >
                  {doorsLocked ? "Doors Locked" : "Doors Unlocked"}
                </button>
              </div>

              {/* iPhone Home Indicator */}
              <div className="flex justify-center pt-2 sm:pt-3.5 pb-1.5 sm:pb-2">
                <span className="h-1 w-24 sm:w-28 rounded-full bg-white/35" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
