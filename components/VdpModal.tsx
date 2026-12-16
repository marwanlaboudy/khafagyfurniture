"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface VdpExtension {
  id: string;
  code: string;
  label: string;
  zoneEn: string;
  zoneAr: string;
}

const EXTENSIONS: VdpExtension[] = [
  {
    id: "ext-1",
    code: "EXT 01",
    label: "Extension 1",
    zoneEn: "Ground Floor · Main Hall",
    zoneAr: "الطابق الأرضي · الصالة الرئيسية",
  },
  {
    id: "ext-2",
    code: "EXT 02",
    label: "Extension 2",
    zoneEn: "First Floor · Master Suite",
    zoneAr: "الطابق الأول · الجناح الرئيسي",
  },
  {
    id: "ext-3",
    code: "EXT 03",
    label: "Extension 3",
    zoneEn: "Garden Pavilion · Guest Wing",
    zoneAr: "جناح الحديقة · الضيافة",
  },
];

type VdpTab = "home" | "live" | "call" | "message" | "settings";

interface VdpModalProps {
  open: boolean;
  onClose: () => void;
}

export default function VdpModal({ open, onClose }: VdpModalProps) {
  const { isAr } = useLanguage();
  const [activeExtIndex, setActiveExtIndex] = useState(0);
  const [tab, setTab] = useState<VdpTab>("home");
  const [unlocked, setUnlocked] = useState(false);
  const [dnd, setDnd] = useState(false);
  const [clock, setClock] = useState("14:02");

  const activeExt = EXTENSIONS[activeExtIndex];

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setTab("home");
  }, [open]);

  const handleUnlock = () => {
    setUnlocked(true);
    window.setTimeout(() => setUnlocked(false), 3000);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex flex-col lg:flex-row items-center justify-center lg:items-end gap-4 sm:gap-6 bg-black/55 backdrop-blur-md px-4 pt-16 sm:pt-20 pb-4 sm:pb-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="VDP Indoor Stations Mobile Viewer"
        >
          {/* Editorial copy on the left (right in Arabic), matching SecurityPhoneModal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className={`relative lg:fixed lg:bottom-12 z-40 pointer-events-none w-full max-w-md shrink-0 px-2 lg:px-0 ${
              isAr ? "lg:right-16 text-right" : "lg:left-16 text-left"
            }`}
          >
            <div className="space-y-1 sm:space-y-2.5">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="h-px w-5 sm:w-9 bg-[#DF9926] shadow-[0_1px_6px_rgba(0,0,0,0.9)]" />
                <p className="text-[9.5px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.22em] sm:tracking-[0.35em] text-[#DF9926] [text-shadow:0_2px_10px_rgba(0,0,0,0.95)]">
                  {isAr ? "FIRST-EB · الإنتركم المرئي" : "FIRST-EB · Video Door Phone"}
                </p>
              </div>
              <h2 className="font-serif text-xl sm:text-4xl xl:text-5xl font-light tracking-tight text-[#f6f2ea] leading-[1.08] [text-shadow:0_4px_24px_rgba(0,0,0,0.95)]">
                {isAr ? (
                  <>
                    تحكم بالدخول،{" "}
                    <span className="italic font-normal text-[#DF9926]">
                      بلمسة واحدة.
                    </span>
                  </>
                ) : (
                  <>
                    Seamless Entry.{" "}
                    <span className="italic font-normal text-[#DF9926]">
                      Every Floor.
                    </span>
                  </>
                )}
              </h2>
              <p className="text-[11px] sm:text-sm xl:text-base text-[#f6f2ea]/90 font-light leading-snug sm:leading-relaxed [text-shadow:0_2px_12px_rgba(0,0,0,0.95)]">
                {isAr
                  ? "تواصل مع زوارك عبر الصوت والصورة وتحكم في الوحدات الداخلية 1 و2 و3 مباشرة من هاتفك."
                  : "Answer visitors in crisp HD, switch between Extensions 1, 2, and 3, and unlock your entrance directly from your phone."}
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
            <div
              dir="ltr"
              className="relative flex flex-col overflow-hidden rounded-[29px] sm:rounded-[38px] bg-[#090a0d] text-[#f6f2ea] border border-white/10"
            >
              {/* Status Bar + Dynamic Island */}
              <div className="relative flex items-center justify-between px-4 sm:px-6 pt-2 sm:pt-3 pb-1 sm:pb-2 text-[9.5px] sm:text-[11px] font-semibold">
                <span>{clock}</span>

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
                    {isAr ? "إنتركم FIRST-EB" : "FIRST-EB VDP"}
                  </p>
                  <h3 className="text-xs sm:text-sm font-medium tracking-wide text-white">
                    {isAr ? "محطات الإنتركم الداخلية" : "Indoor VDP Stations"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Put phone away"
                  className="rounded-full border border-white/15 bg-white/5 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] uppercase tracking-wider text-white/75 hover:bg-white/15 transition cursor-pointer"
                >
                  {isAr ? "إغلاق" : "Close"}
                </button>
              </div>

              {/* Main VDP Indoor Monitor Viewport */}
              <div className="relative mx-2 sm:mx-3 mt-1.5 sm:mt-3 overflow-hidden rounded-xl sm:rounded-2xl border border-white/15 bg-[#0d0d0f] shadow-lg">
                {/* Diagonal glass sheen */}
                <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(110deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0.02)_46%,transparent_46.5%)]" />

                <div className="p-2 sm:p-2.5 pb-1.5">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-gradient-to-br from-[#f8f5ef] via-[#ece5d9] to-[#c9bea9] text-[#222225]">
                    <div className="pointer-events-none absolute -left-6 -bottom-8 h-28 w-28 rounded-full bg-[#b9ad99]/55 blur-xl" />
                    <div className="pointer-events-none absolute right-1 bottom-0 h-24 w-36 rounded-full bg-[#a89882]/45 blur-xl" />

                    {tab === "home" && (
                      <>
                        {/* Top-right status icons */}
                        <div className="absolute top-1.5 right-2 flex items-center gap-1.5 text-[#3a3a3d]">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-2.5 w-2.5 sm:h-3 sm:w-3">
                            <rect x="3" y="4" width="18" height="16" rx="2" />
                            <circle cx="9" cy="10" r="1.5" />
                            <path d="M21 16l-5-5-4 4-3-3-6 6" />
                          </svg>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" className="h-2.5 w-2.5 sm:h-3 sm:w-3">
                            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                            <circle cx="12" cy="20" r="1" fill="currentColor" />
                          </svg>
                          <button
                            type="button"
                            onClick={() => setDnd((v) => !v)}
                            className="cursor-pointer"
                            title="Do Not Disturb"
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-2.5 w-2.5 sm:h-3 sm:w-3">
                              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                              {!dnd && <line x1="2" y1="2" x2="22" y2="22" />}
                            </svg>
                          </button>
                        </div>

                        {/* Left curved gear tab */}
                        <button
                          type="button"
                          onClick={() => setTab("settings")}
                          className="absolute left-0 top-1/2 -translate-y-1/2 flex h-8 w-3.5 sm:h-10 sm:w-4 items-center justify-center rounded-r-full bg-white/90 shadow cursor-pointer"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="#3a3a3d" strokeWidth="1.8" className="h-2.5 w-2.5 -ml-0.5">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                          </svg>
                        </button>

                        {/* Clock + Extension Label */}
                        <div className="absolute left-5 sm:left-6 top-4 sm:top-5">
                          <p className="text-xl sm:text-2xl font-light tracking-tight text-[#252528] leading-none">
                            {clock}
                          </p>
                          <p className="mt-0.5 text-[8.5px] sm:text-[10px] font-normal text-[#4a4a4e]">
                            {activeExt.label}
                          </p>
                        </div>

                        {/* Right circular visitor button */}
                        <button
                          type="button"
                          onClick={() => setTab("live")}
                          className="absolute right-5 sm:right-7 top-6 sm:top-7 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/90 text-[#333338] shadow cursor-pointer hover:scale-105 transition"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 sm:h-4 sm:w-4">
                            <path d="M6 2h12" />
                            <path d="M6 22h12" />
                            <path d="M8 2v4l4 4 4-4V2" />
                            <path d="M8 22v-4l4-4 4 4v4" />
                          </svg>
                        </button>

                        {/* Bottom 4 App Icons */}
                        <div className="absolute inset-x-4 sm:inset-x-6 bottom-2 sm:bottom-2.5 grid grid-cols-4 gap-2 sm:gap-3">
                          <button
                            type="button"
                            onClick={() => setTab("call")}
                            className="group flex flex-col items-center gap-0.5 cursor-pointer"
                          >
                            <div className="relative flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#34c759] text-white shadow group-hover:scale-105 transition">
                              <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#ef4444] text-[7px] font-bold text-white">
                                1
                              </span>
                              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 sm:h-4 sm:w-4">
                                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
                              </svg>
                            </div>
                            <span className="text-[7px] sm:text-[8px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
                              Call
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setTab("message")}
                            className="group flex flex-col items-center gap-0.5 cursor-pointer"
                          >
                            <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#f5b400] text-white shadow group-hover:scale-105 transition">
                              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 sm:h-4 sm:w-4">
                                <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm8 7.5L20 7.5V7l-8 5-8-5v.5l8 5z" />
                              </svg>
                            </div>
                            <span className="text-[7px] sm:text-[8px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
                              Message
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setTab("live")}
                            className="group flex flex-col items-center gap-0.5 cursor-pointer"
                          >
                            <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#3b82f6] text-white shadow group-hover:scale-105 transition">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-3.5 w-3.5 sm:h-4 sm:w-4">
                                <circle cx="12" cy="12" r="7" />
                                <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                              </svg>
                            </div>
                            <span className="text-[7px] sm:text-[8px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
                              Live View
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setTab("settings")}
                            className="group flex flex-col items-center gap-0.5 cursor-pointer"
                          >
                            <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#6d5dfc] text-white shadow group-hover:scale-105 transition">
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 sm:h-4 sm:w-4">
                                <circle cx="12" cy="12" r="3" />
                                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                              </svg>
                            </div>
                            <span className="text-[7px] sm:text-[8px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
                              Settings
                            </span>
                          </button>
                        </div>
                      </>
                    )}

                    {tab === "live" && (
                      <div className="relative h-full w-full bg-black">
                        <img
                          src="/assets/transition/villa-final-hq.webp"
                          alt="Front Gate Live View"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/45" />
                        <div className="absolute top-1.5 inset-x-2 flex items-center justify-between text-[8.5px] text-white">
                          <span className="inline-flex items-center gap-1 font-medium">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Front Gate · LIVE
                          </span>
                          <button
                            type="button"
                            onClick={() => setTab("home")}
                            className="rounded-full bg-white/20 px-2 py-0.5 text-[8.5px] cursor-pointer"
                          >
                            Back
                          </button>
                        </div>
                        <div className="absolute bottom-1.5 inset-x-2 flex items-center justify-between gap-1.5">
                          <button
                            type="button"
                            onClick={handleUnlock}
                            className="rounded-full bg-[#34c759] px-2.5 py-0.5 text-[8.5px] font-semibold text-white cursor-pointer"
                          >
                            {unlocked ? "Unlocked ✓" : "Unlock"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setTab("call")}
                            className="rounded-full bg-[#3b82f6] px-2.5 py-0.5 text-[8.5px] font-semibold text-white cursor-pointer"
                          >
                            Talk
                          </button>
                        </div>
                      </div>
                    )}

                    {tab === "call" && (
                      <div className="flex h-full w-full flex-col items-center justify-between p-2.5 text-center">
                        <div className="flex w-full items-center justify-between text-[8.5px] text-[#4a4a4e]">
                          <span>{activeExt.label} · Calling</span>
                          <button
                            type="button"
                            onClick={() => setTab("home")}
                            className="rounded-full bg-black/10 px-2 py-0.5 font-medium cursor-pointer"
                          >
                            Back
                          </button>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#252528]">
                            Front Gate Intercom
                          </p>
                          <p className="text-[9px] text-[#5c5c60]">
                            {unlocked ? "Door Unlocked ✓" : "Two-way audio active"}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleUnlock}
                            className="rounded-full bg-[#34c759] px-3 py-1 text-[8.5px] font-semibold text-white cursor-pointer"
                          >
                            {unlocked ? "Unlocked" : "Unlock"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setTab("home")}
                            className="rounded-full bg-[#ef4444] px-3 py-1 text-[8.5px] font-semibold text-white cursor-pointer"
                          >
                            End
                          </button>
                        </div>
                      </div>
                    )}

                    {tab === "message" && (
                      <div className="flex h-full w-full flex-col justify-between p-2.5">
                        <div className="flex items-center justify-between">
                          <p className="text-[10px] font-semibold text-[#252528]">
                            Visitor Log (1)
                          </p>
                          <button
                            type="button"
                            onClick={() => setTab("home")}
                            className="rounded-full bg-black/10 px-2 py-0.5 text-[8.5px] font-medium cursor-pointer"
                          >
                            Back
                          </button>
                        </div>
                        <div className="rounded-lg bg-white/80 p-2 flex items-center justify-between">
                          <div>
                            <p className="text-[9.5px] font-medium text-[#252528]">
                              Front Gate Ring
                            </p>
                            <p className="text-[8px] text-[#666]">
                              {activeExt.label} · {clock}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setTab("live")}
                            className="rounded-full bg-[#3b82f6] px-2.5 py-0.5 text-[8.5px] text-white cursor-pointer"
                          >
                            View
                          </button>
                        </div>
                        <div />
                      </div>
                    )}

                    {tab === "settings" && (
                      <div className="flex h-full w-full flex-col justify-between p-2.5">
                        <div className="flex items-center justify-between">
                          <p className="text-[10px] font-semibold text-[#252528]">
                            {activeExt.label} Settings
                          </p>
                          <button
                            type="button"
                            onClick={() => setTab("home")}
                            className="rounded-full bg-black/10 px-2 py-0.5 text-[8.5px] font-medium cursor-pointer"
                          >
                            Back
                          </button>
                        </div>
                        <div className="space-y-1 text-[9px]">
                          <div className="flex items-center justify-between rounded-lg bg-white/80 px-2.5 py-1.5">
                            <span>Do Not Disturb</span>
                            <button
                              type="button"
                              onClick={() => setDnd((v) => !v)}
                              className={`rounded-full px-2 py-0.5 text-[8px] font-semibold cursor-pointer ${
                                dnd ? "bg-[#34c759] text-white" : "bg-black/10 text-[#444]"
                              }`}
                            >
                              {dnd ? "ON" : "OFF"}
                            </button>
                          </div>
                        </div>
                        <div />
                      </div>
                    )}
                  </div>
                </div>

                {/* Brushed Aluminum Bottom Chin */}
                <div className="h-2.5 sm:h-3 w-full bg-gradient-to-b from-[#d8d8dc] via-[#e9e9ec] to-[#b8b8be] border-t border-white/40" />
              </div>

              {/* Active Extension Status Strip */}
              <div className="mx-2 sm:mx-3 mt-1.5 sm:mt-2 flex items-center justify-between rounded-lg sm:rounded-xl bg-white/5 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[9px] sm:text-[10px]">
                <span className="text-white/60">
                  {isAr ? activeExt.zoneAr : activeExt.zoneEn}
                </span>
                <span className="font-mono text-emerald-400">ONLINE</span>
              </div>

              {/* 3-Extension Switcher Grid (Extension 1, Extension 2, Extension 3) */}
              <div className="grid grid-cols-3 gap-1 sm:gap-1.5 px-2 sm:px-3 mt-1.5 sm:mt-2">
                {EXTENSIONS.map((ext, idx) => {
                  const selected = idx === activeExtIndex;
                  return (
                    <button
                      key={ext.id}
                      type="button"
                      onClick={() => {
                        setActiveExtIndex(idx);
                        setTab("home");
                      }}
                      className={`group relative overflow-hidden rounded-lg border p-1.5 text-left transition cursor-pointer ${
                        selected
                          ? "border-[#DF9926] bg-[#DF9926]/15 ring-1 ring-[#DF9926]/50"
                          : "border-white/10 bg-white/[0.04] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-[8px] font-semibold text-[#DF9926]">
                          {ext.code}
                        </span>
                        <span className="truncate text-[9px] font-medium text-white">
                          {ext.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Controls */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2 px-2 sm:px-3 mt-1.5 sm:mt-3">
                <button
                  type="button"
                  onClick={handleUnlock}
                  className={`rounded-lg sm:rounded-xl border px-2 sm:px-3 py-1.5 sm:py-2 text-[8.5px] sm:text-[10px] font-medium uppercase tracking-wider transition cursor-pointer ${
                    unlocked
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                      : "border-[#DF9926]/60 bg-[#DF9926]/15 text-[#DF9926]"
                  }`}
                >
                  {unlocked
                    ? isAr
                      ? "تم فتح الباب"
                      : "Door Unlocked"
                    : isAr
                      ? "فتح البوابة"
                      : "Unlock Gate"}
                </button>
                <button
                  type="button"
                  onClick={() => setTab((t) => (t === "live" ? "home" : "live"))}
                  className="rounded-lg sm:rounded-xl border border-white/15 bg-white/5 px-2 sm:px-3 py-1.5 sm:py-2 text-[8.5px] sm:text-[10px] font-medium uppercase tracking-wider text-white/80 hover:bg-white/10 transition cursor-pointer"
                >
                  {tab === "live"
                    ? isAr
                      ? "الشاشة الرئيسية"
                      : "Station Home"
                    : isAr
                      ? "بث البوابة"
                      : "Gate Live View"}
                </button>
              </div>

              {/* Home Indicator Bar */}
              <div className="mt-2 sm:mt-3 mb-1.5 sm:mb-2 flex justify-center">
                <div className="h-1 w-20 sm:w-28 rounded-full bg-white/30" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
