"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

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
    label: "Front Facade & Gate",
    src: "/assets/transition/villa-final-hq.webp",
    status: "PERIMETER SECURE",
  },
  {
    id: "cam-02",
    code: "CAM 02",
    label: "Main Foyer & Entry",
    src: "/assets/enter-walkthrough/frame-0035.webp",
    status: "DOOR LOCKED",
  },
  {
    id: "cam-03",
    code: "CAM 03",
    label: "Living & Lounge",
    src: "/assets/enter-walkthrough/frame-0075.webp",
    status: "NO MOTION",
  },
  {
    id: "cam-04",
    code: "CAM 04",
    label: "Interior Hall",
    src: "/assets/enter-walkthrough/frame-0118.webp",
    status: "SENSOR ARMED",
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
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 backdrop-blur-[2px] px-4 pb-4 sm:pb-8"
          style={{ perspective: 1400 }}
        >
          {/* Faded-in Security & Cameras Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block fixed bottom-12 left-16 z-40 pointer-events-none max-w-md"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-[#DF9926] shadow-[0_1px_6px_rgba(0,0,0,0.9)]" />
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.35em] text-[#DF9926] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                  KTC · Smart Security
                </p>
              </div>
              <h2 className="text-4xl xl:text-5xl font-light tracking-tight text-[#f6f2ea] leading-[1.1] [text-shadow:0_4px_24px_rgba(0,0,0,0.95)]">
                Protected.{" "}
                <span className="italic font-normal text-[#DF9926]">
                  Every Angle.
                </span>
              </h2>
              <p className="text-sm xl:text-base text-[#f6f2ea]/90 font-light leading-relaxed [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                We integrate discreet smart security cameras throughout the residence—keeping every entrance and room monitored for 24/7 peace of mind.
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
            className="relative w-[330px] sm:w-[355px] rounded-[48px] bg-gradient-to-b from-[#2c2c2e] via-[#18181b] to-[#111113] p-[11px] shadow-[0_35px_90px_rgba(0,0,0,0.85),inset_0_0_0_1.5px_rgba(255,255,255,0.22)] select-none"
          >
            {/* Side hardware buttons */}
            <span className="absolute -left-[3px] top-28 h-8 w-[3px] rounded-l bg-[#3a3a3c]" />
            <span className="absolute -left-[3px] top-40 h-12 w-[3px] rounded-l bg-[#3a3a3c]" />
            <span className="absolute -right-[3px] top-36 h-16 w-[3px] rounded-r bg-[#3a3a3c]" />

            {/* iPhone Screen */}
            <div className="relative flex flex-col overflow-hidden rounded-[38px] bg-[#090a0d] text-[#f6f2ea] border border-white/10">
              {/* Status Bar + Dynamic Island */}
              <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold">
                <span>{clock.slice(0, 5) || "23:09"}</span>

                {/* Dynamic Island */}
                <div className="mx-auto flex h-6 w-24 items-center justify-between rounded-full bg-black px-2.5 shadow-inner border border-white/5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1a1a2e] ring-1 ring-white/10" />
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-white/80">
                  <span>5G</span>
                  <span className="inline-flex h-2.5 w-5 items-center rounded-[3px] border border-white/60 p-[1px]">
                    <span className="h-full w-3.5 rounded-[1px] bg-emerald-400" />
                  </span>
                </div>
              </div>

              {/* App Header */}
              <div className="flex items-center justify-between px-4 pt-1 pb-2.5 border-b border-white/10">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.28em] text-[#DF9926]">
                    KTC Security
                  </p>
                  <h3 className="text-sm font-medium tracking-wide text-white">
                    Villa Live Cameras
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Put phone away"
                  className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/75 hover:bg-white/15 transition cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* Main Live Camera Viewport */}
              <div className="relative mx-3 mt-3 overflow-hidden rounded-2xl border border-white/15 bg-black aspect-video">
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
              <div className="mx-3 mt-2 flex items-center justify-between rounded-xl bg-white/5 px-3 py-1.5 text-[10px]">
                <span className="text-white/60">Feed Status</span>
                <span className="font-mono text-emerald-400">
                  {activeCam.status}
                </span>
              </div>

              {/* 4-Camera Switcher Grid */}
              <div className="grid grid-cols-2 gap-2 px-3 mt-2.5">
                {CAMERAS.map((cam, idx) => {
                  const selected = idx === activeCamIndex;
                  return (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => setActiveCamIndex(idx)}
                      className={`group relative overflow-hidden rounded-xl border text-left transition cursor-pointer ${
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
                        <div className="absolute bottom-1 left-1.5 right-1.5 flex items-center justify-between text-[8.5px]">
                          <span className="font-mono font-semibold text-[#DF9926]">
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
              <div className="grid grid-cols-2 gap-2 px-3 mt-3">
                <button
                  type="button"
                  onClick={() => setIsArmed((v) => !v)}
                  className={`rounded-xl border px-3 py-2 text-[10px] font-medium uppercase tracking-wider transition cursor-pointer ${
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
                  className={`rounded-xl border px-3 py-2 text-[10px] font-medium uppercase tracking-wider transition cursor-pointer ${
                    doorsLocked
                      ? "border-[#DF9926]/60 bg-[#DF9926]/15 text-[#DF9926]"
                      : "border-white/15 bg-white/5 text-white/70"
                  }`}
                >
                  {doorsLocked ? "Doors Locked" : "Doors Unlocked"}
                </button>
              </div>

              {/* iPhone Home Indicator */}
              <div className="flex justify-center pt-3.5 pb-2">
                <span className="h-1 w-28 rounded-full bg-white/35" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
