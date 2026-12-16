"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

type BarrierState = "closed" | "diagonal" | "vertical";

interface AutomatedGatesModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AutomatedGatesModal({
  open,
  onClose,
}: AutomatedGatesModalProps) {
  const { isAr } = useLanguage();
  const [slidingOpen, setSlidingOpen] = useState(false);
  const [barrierState, setBarrierState] = useState<BarrierState>("closed");
  const [bollardsDown, setBollardsDown] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const cycleBarrier = () => {
    setBarrierState((prev) =>
      prev === "closed"
        ? "diagonal"
        : prev === "diagonal"
          ? "vertical"
          : "closed"
    );
  };

  const barrierAngle =
    barrierState === "closed" ? 0 : barrierState === "diagonal" ? -42 : -88;

  const allOpen = slidingOpen && barrierState === "vertical" && bollardsDown;

  const toggleAll = () => {
    const next = !allOpen;
    setSlidingOpen(next);
    setBarrierState(next ? "vertical" : "closed");
    setBollardsDown(next);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/70 backdrop-blur-md px-2.5 pt-20 pb-3 sm:px-4 sm:py-6"
          role="dialog"
          aria-modal="true"
          aria-label="Automated Gates Control"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl max-h-[calc(100dvh-5.75rem)] sm:max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl border border-[#B6935B]/40 bg-[#161310]/95 p-3.5 sm:p-7 text-[#f6f2ea] shadow-[0_30px_90px_rgba(0,0,0,0.85)] space-y-2.5 sm:space-y-5"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? "إغلاق البوابات الآلية" : "Close Automated Gates"}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-[#f6f2ea]/40 bg-[#DF9926] text-[#14110e] shadow-[0_6px_20px_rgba(0,0,0,0.65)] hover:bg-[#eab04a] transition cursor-pointer"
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

            {/* Header */}
            <div className="flex items-center justify-between gap-2 pe-9 sm:pe-10">
              <div>
                <p className="text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[#DF9926]">
                  {isAr
                    ? "FIRST-EB · التحكم بالمداخل"
                    : "FIRST-EB · Access & Gate Automation"}
                </p>
                <h3 className="text-base sm:text-2xl font-light text-white">
                  {isAr ? "محاكي البوابات الآلية" : "Automated Gates Control"}
                </h3>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-[#D7C9B4]/60">
                  {isAr ? "اضغط على أي بوابة للتشغيل" : "Click any gate to toggle"}
                </span>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="rounded-full border border-[#DF9926]/70 bg-[#DF9926]/15 px-3 sm:px-4 py-1 sm:py-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#f3b64a] hover:bg-[#DF9926]/30 transition cursor-pointer"
                >
                  {allOpen
                    ? isAr
                      ? "إغلاق الكل"
                      : "Close All"
                    : isAr
                      ? "فتح الكل"
                      : "Open All"}
                </button>
              </div>
            </div>

            {/* All 3 Gates Shown Simultaneously (compact on phone so all 3 fit at once) */}
            <div className="grid gap-2.5 sm:gap-4 md:grid-cols-3">
              {/* 1. VILLA SLIDING GATE */}
              <div className="rounded-xl sm:rounded-2xl border border-white/15 bg-white/[0.03] p-2.5 sm:p-4 flex flex-col justify-between gap-2 sm:gap-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#EFE6D8]">
                    {isAr ? "بوابة فيلا منزلقة" : "Villa Sliding Gate"}
                  </h4>
                  <span className="text-[8.5px] sm:text-[9px] font-mono uppercase text-[#DF9926]">
                    {slidingOpen ? "OPEN" : "CLOSED"}
                  </span>
                </div>

                <button
                  type="button"
                  dir="ltr"
                  onClick={() => setSlidingOpen((v) => !v)}
                  className="relative h-24 sm:h-48 w-full overflow-hidden rounded-lg sm:rounded-xl border border-white/15 bg-gradient-to-b from-[#1e2430] via-[#17191f] to-[#0f0e0d] cursor-pointer text-left focus:outline-none"
                  aria-label="Toggle Villa Sliding Gate"
                >
                  <div className="absolute inset-x-0 bottom-0 h-6 sm:h-11 bg-[#262320] border-t border-white/10" />
                  <div className="absolute inset-x-4 bottom-6 sm:bottom-11 h-0.5 sm:h-1 bg-[#8e8579]" />

                  {/* Left pillar */}
                  <div className="absolute left-4 bottom-6 sm:bottom-11 h-14 sm:h-28 w-5 sm:w-7 rounded-t-md border border-white/15 bg-gradient-to-b from-[#4c453d] to-[#2c2722]">
                    <span
                      className={`absolute -top-1.5 sm:-top-2 left-1/2 -translate-x-1/2 h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full transition ${
                        slidingOpen
                          ? "bg-emerald-400 shadow-[0_0_10px_#34d399]"
                          : "bg-[#DF9926] shadow-[0_0_8px_#DF9926]"
                      }`}
                    />
                  </div>

                  {/* Right pillar */}
                  <div className="absolute right-4 bottom-6 sm:bottom-11 h-14 sm:h-28 w-5 sm:w-7 rounded-t-md border border-white/15 bg-gradient-to-b from-[#4c453d] to-[#2c2722] z-20" />

                  {/* Sliding gate leaf */}
                  <div className="absolute left-[36px] right-[36px] sm:left-[44px] sm:right-[44px] bottom-[25px] sm:bottom-[46px] h-12 sm:h-24 overflow-hidden">
                    <motion.div
                      animate={{ x: slidingOpen ? "88%" : "0%" }}
                      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full rounded-sm border border-[#B6935B]/80 sm:border-2 bg-[#1a1714]/95 p-0.5 sm:p-1"
                    >
                      <div className="grid grid-cols-8 gap-0.5 sm:gap-1 h-full">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <div
                            key={i}
                            className="h-full rounded-[1px] bg-gradient-to-b from-[#4a3e31] via-[#2c241c] to-[#1e1914] border-x border-[#B6935B]/25"
                          />
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Motor */}
                  <div className="absolute right-9 sm:right-11 bottom-6 sm:bottom-11 h-4 w-5 sm:h-7 sm:w-8 rounded-t bg-[#2c2f36] border border-white/15 z-20 flex items-center justify-center">
                    <span className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setSlidingOpen(true)}
                    className={`rounded-lg sm:rounded-xl border px-2 py-1.5 sm:px-2.5 sm:py-2 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.12em] transition cursor-pointer ${
                      slidingOpen
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                        : "border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30"
                    }`}
                  >
                    {isAr ? "فتح" : "Open"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlidingOpen(false)}
                    className={`rounded-lg sm:rounded-xl border px-2 py-1.5 sm:px-2.5 sm:py-2 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.12em] transition cursor-pointer ${
                      !slidingOpen
                        ? "border-[#DF9926] bg-[#DF9926]/20 text-white"
                        : "border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30"
                    }`}
                  >
                    {isAr ? "إغلاق" : "Close"}
                  </button>
                </div>
              </div>

              {/* 2. MALL BARRIER ARM */}
              <div className="rounded-xl sm:rounded-2xl border border-white/15 bg-white/[0.03] p-2.5 sm:p-4 flex flex-col justify-between gap-2 sm:gap-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#EFE6D8]">
                    {isAr ? "حاجز المول" : "Mall Barrier Arm"}
                  </h4>
                  <span className="text-[8.5px] sm:text-[9px] font-mono uppercase text-[#DF9926]">
                    {barrierState === "closed"
                      ? "0°"
                      : barrierState === "diagonal"
                        ? "45°"
                        : "90°"}
                  </span>
                </div>

                <button
                  type="button"
                  dir="ltr"
                  onClick={cycleBarrier}
                  className="relative h-24 sm:h-48 w-full overflow-hidden rounded-lg sm:rounded-xl border border-white/15 bg-gradient-to-b from-[#1e2430] via-[#17191f] to-[#0f0e0d] cursor-pointer text-left focus:outline-none"
                  aria-label="Toggle Mall Barrier Arm"
                >
                  <div className="absolute inset-x-0 bottom-0 h-6 sm:h-11 bg-[#202226] border-t border-white/10">
                    <div className="mt-2.5 sm:mt-5 mx-auto w-2/3 border-t border-dashed sm:border-t-2 border-white/25" />
                  </div>

                  {/* Pedestal */}
                  <div className="absolute left-6 sm:left-7 bottom-6 sm:bottom-11 h-11 sm:h-20 w-7 sm:w-10 rounded-t-md sm:rounded-t-lg border border-white/20 bg-gradient-to-b from-[#d99b26] to-[#9a6a12] flex flex-col items-center pt-1 sm:pt-1.5">
                    <div className="h-2 w-4 sm:h-2.5 sm:w-6 rounded-sm bg-black/75 flex items-center justify-center">
                      <span
                        className={`h-1 w-2.5 sm:h-1.5 sm:w-3.5 rounded-full ${
                          barrierState === "vertical"
                            ? "bg-emerald-400"
                            : barrierState === "diagonal"
                              ? "bg-amber-300"
                              : "bg-red-500"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Boom arm */}
                  <motion.div
                    animate={{ rotate: barrierAngle }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    style={{ originX: 0, originY: 0.5 }}
                    className="absolute left-[38px] sm:left-[48px] bottom-[56px] sm:bottom-[108px] h-2 sm:h-3 w-[65%] sm:w-[68%] rounded-r-full shadow-lg overflow-hidden border border-white/25"
                  >
                    <div
                      className="h-full w-full"
                      style={{
                        background:
                          "repeating-linear-gradient(125deg, #f5f5f5 0px, #f5f5f5 12px, #dc2626 12px, #dc2626 24px)",
                      }}
                    />
                  </motion.div>

                  <div className="absolute left-[34px] sm:left-[42px] bottom-[52px] sm:bottom-[102px] h-3.5 w-3.5 sm:h-5 sm:w-5 rounded-full bg-[#18181b] border-2 border-white/60 z-10" />
                </button>

                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { state: "closed" as BarrierState, en: "0°", ar: "مغلق" },
                    { state: "diagonal" as BarrierState, en: "45°", ar: "مائل" },
                    { state: "vertical" as BarrierState, en: "90°", ar: "عمودي" },
                  ].map((btn) => (
                    <button
                      key={btn.state}
                      type="button"
                      onClick={() => setBarrierState(btn.state)}
                      className={`rounded-lg sm:rounded-xl border px-2 py-1.5 sm:py-2 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.1em] transition cursor-pointer ${
                        barrierState === btn.state
                          ? "border-[#DF9926] bg-[#DF9926]/20 text-white"
                          : "border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30"
                      }`}
                    >
                      {isAr ? btn.ar : btn.en}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. HYDRAULIC CAR STOPPERS */}
              <div className="rounded-xl sm:rounded-2xl border border-white/15 bg-white/[0.03] p-2.5 sm:p-4 flex flex-col justify-between gap-2 sm:gap-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#EFE6D8]">
                    {isAr ? "مصدات السيارات" : "Car Stoppers"}
                  </h4>
                  <span className="text-[8.5px] sm:text-[9px] font-mono uppercase text-[#DF9926]">
                    {bollardsDown ? "DOWN" : "RAISED"}
                  </span>
                </div>

                <button
                  type="button"
                  dir="ltr"
                  onClick={() => setBollardsDown((v) => !v)}
                  className="relative h-24 sm:h-48 w-full overflow-hidden rounded-lg sm:rounded-xl border border-white/15 bg-gradient-to-b from-[#1e2430] via-[#17191f] to-[#0f0e0d] cursor-pointer text-left focus:outline-none"
                  aria-label="Toggle Hydraulic Car Bollards"
                >
                  <div className="absolute inset-x-0 bottom-0 h-6 sm:h-12 bg-[#242220] border-t border-white/15" />

                  <div className="absolute inset-x-8 bottom-6 sm:bottom-12 flex items-end justify-around">
                    {[0, 1, 2].map((idx) => (
                      <div
                        key={idx}
                        className="relative h-14 sm:h-24 w-6 sm:w-8 overflow-hidden flex items-end justify-center"
                      >
                        <motion.div
                          animate={{ y: bollardsDown ? "88%" : "0%" }}
                          transition={{
                            duration: 0.8,
                            delay: idx * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="h-12 sm:h-20 w-4 sm:w-6 rounded-t-full border border-white/30 bg-gradient-to-r from-[#52525b] via-[#d4d4d8] to-[#3f3f46] shadow-xl flex flex-col items-center pt-1.5 sm:pt-2"
                        >
                          <div
                            className={`h-1 sm:h-1.5 w-full ${
                              bollardsDown
                                ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
                                : "bg-[#DF9926] shadow-[0_0_8px_#DF9926]"
                            }`}
                          />
                        </motion.div>
                      </div>
                    ))}
                  </div>

                  <div className="absolute inset-x-8 bottom-[23px] sm:bottom-[46px] flex justify-around">
                    {[0, 1, 2].map((idx) => (
                      <div
                        key={idx}
                        className="h-1 sm:h-1.5 w-6 sm:w-9 rounded-full bg-[#111] border border-white/20"
                      />
                    ))}
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setBollardsDown(true)}
                    className={`rounded-lg sm:rounded-xl border px-2 py-1.5 sm:px-2.5 sm:py-2 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.12em] transition cursor-pointer ${
                      bollardsDown
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                        : "border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30"
                    }`}
                  >
                    {isAr ? "إنزال" : "Lower"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBollardsDown(false)}
                    className={`rounded-lg sm:rounded-xl border px-2 py-1.5 sm:px-2.5 sm:py-2 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.12em] transition cursor-pointer ${
                      !bollardsDown
                        ? "border-[#DF9926] bg-[#DF9926]/20 text-white"
                        : "border-white/15 bg-white/[0.06] text-white/80 hover:border-white/30"
                    }`}
                  >
                    {isAr ? "رفع" : "Raise"}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
