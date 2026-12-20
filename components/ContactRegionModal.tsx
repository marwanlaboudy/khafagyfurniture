"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const WHATSAPP_MESSAGE = encodeURIComponent("كنت حابب أتواصل معاكم");

export const OMAN_WHATSAPP_URL = `https://wa.me/96879990301?text=${WHATSAPP_MESSAGE}`;
export const EGYPT_WHATSAPP_URL = `https://wa.me/201113846111?text=${WHATSAPP_MESSAGE}`;

export function openContactChooser() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("ktc:openContact"));
  }
}

export default function ContactRegionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { isAr } = useLanguage();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-[#DF9926]/40 bg-[#181512]/95 p-6 sm:p-7 text-[#f6f2ea] shadow-[0_24px_70px_rgba(0,0,0,0.75)] space-y-5"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={isAr ? "إغلاق" : "Close"}
              className="absolute top-4 end-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#f6f2ea] hover:bg-white/20 transition cursor-pointer"
            >
              ✕
            </button>

            <div className="space-y-1.5 pe-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#DF9926]">
                {isAr ? "تواصل معنا" : "Contact Us"}
              </p>
              <h3 className="text-xl sm:text-2xl font-light text-white">
                {isAr ? "اختر الفرع الأقرب إليك" : "Choose Oman or Egypt"}
              </h3>
              <p className="text-xs sm:text-sm text-[#f6f2ea]/70 font-light">
                {isAr
                  ? "حدد الدولة للتواصل مباشرة عبر واتساب مع الفريق المختص."
                  : "Select a location to chat directly with our team on WhatsApp."}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={OMAN_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group flex flex-col justify-between gap-2 rounded-2xl border border-[#DF9926]/45 bg-[#241F1B] p-4 hover:border-[#DF9926] hover:bg-[#DF9926]/15 transition"
              >
                <div className="space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DF9926]">
                    {isAr ? "سلطنة عُمان" : "Oman"}
                  </p>
                  <p className="text-base font-medium text-white">
                    {isAr ? "فرع عُمان" : "Oman Office"}
                  </p>
                </div>
                <p className="text-xs font-mono text-[#f6f2ea]/75 group-hover:text-white" dir="ltr">
                  +968-79990301
                </p>
              </a>

              <a
                href={EGYPT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group flex flex-col justify-between gap-2 rounded-2xl border border-[#DF9926]/45 bg-[#241F1B] p-4 hover:border-[#DF9926] hover:bg-[#DF9926]/15 transition"
              >
                <div className="space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#DF9926]">
                    {isAr ? "جمهورية مصر العربية" : "Egypt"}
                  </p>
                  <p className="text-base font-medium text-white">
                    {isAr ? "فرع مصر" : "Egypt Office"}
                  </p>
                </div>
                <p className="text-xs font-mono text-[#f6f2ea]/75 group-hover:text-white" dir="ltr">
                  +20-1113846111
                </p>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
