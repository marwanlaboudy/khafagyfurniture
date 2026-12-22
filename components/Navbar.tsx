"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import ContactRegionModal from "@/components/ContactRegionModal";

export default function Navbar() {
  const { isAr, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    const onOpenContact = () => setContactModalOpen(true);
    window.addEventListener("ktc:openContact", onOpenContact);
    return () => window.removeEventListener("ktc:openContact", onOpenContact);
  }, []);

  const smoothScrollToElement = (target: HTMLElement, offset = 0) => {
    const startY = window.scrollY;
    const targetY = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - offset
    );
    const distance = targetY - startY;
    if (Math.abs(distance) < 4) return;

    const duration = 1800; // Smooth, slow editorial scroll
    let startTime: number | null = null;
    let cancelled = false;

    const cancel = () => {
      cancelled = true;
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
    };

    window.addEventListener("wheel", cancel, { passive: true, once: true });
    window.addEventListener("touchstart", cancel, { passive: true, once: true });

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      if (cancelled) return;
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        window.removeEventListener("wheel", cancel);
        window.removeEventListener("touchstart", cancel);
      }
    };

    requestAnimationFrame(step);
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname === "/") {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("ktc:openHome"));
    }
  };

  const handleSectionClick =
    (sectionId: string, eventName: string, offset = 0) =>
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      const target = document.getElementById(sectionId);
      if (!target) {
        if (window.location.pathname === "/") {
          e.preventDefault();
          window.dispatchEvent(new CustomEvent(eventName));
        }
        return;
      }

      e.preventDefault();
      smoothScrollToElement(target, offset);
    };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-[70] w-[min(96vw,1440px)]"
      >
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-2 sm:gap-3 rounded-full border border-white/25 bg-white/[0.08] px-4 sm:px-7 py-2.5 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.18)]"
        >
          {/* Left: Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 min-w-0 sm:gap-3.5 sm:shrink-0"
            dir={isAr ? "rtl" : "ltr"}
          >
            <Image
              src="/images/brand-logo.png"
              alt={isAr ? "شعار بناة العنصر الأول" : "First Element Builders logo"}
              width={72}
              height={44}
              priority
              className="h-8 w-auto sm:h-10 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] shrink-0"
            />
            <div className="flex flex-col items-start gap-0.5 min-w-0 sm:flex-row sm:items-center sm:gap-3">
              <span
                className={`font-serif text-base sm:text-[26px] font-light leading-none text-[#f6f2ea] whitespace-nowrap ${
                  isAr ? "tracking-normal" : "tracking-[0.16em] sm:tracking-[0.2em]"
                }`}
              >
                {isAr ? "بناة العنصر الأول" : "FIRST-EB"}
              </span>
              <span className="hidden sm:block h-4 w-px bg-[#DF9926]/50" aria-hidden="true" />
              <span
                className={`inline-block text-[7.5px] leading-tight sm:text-[10px] sm:text-center font-semibold uppercase text-[#f3b64a] sm:whitespace-nowrap ${
                  isAr ? "tracking-normal" : "tracking-[0.12em] sm:tracking-[0.22em]"
                }`}
              >
                {isAr ? (
                  "عمارة ومقاولات شبكات"
                ) : (
                  <>
                    Arch. &amp; network
                    <br />
                    Contrac.
                  </>
                )}
              </span>
            </div>
          </Link>

          {/* Desktop Right: Home · Projects · Portfolio · Services · About · Contact Us · Language */}
          <ul className="hidden sm:flex items-center gap-4">
            <li>
              <Link
                href="/?view=home"
                onClick={handleHomeClick}
                className="text-xs sm:text-[13px] font-normal uppercase tracking-[0.18em] text-[#f6f2ea]/90 hover:text-white transition-colors whitespace-nowrap"
              >
                {isAr ? "الرئيسية" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true">
              <span className="block h-1 w-1 rounded-full bg-white/35" />
            </li>
            <li>
              <Link
                href="/projects"
                className="text-xs sm:text-[13px] font-normal uppercase tracking-[0.18em] text-[#f6f2ea]/90 hover:text-white transition-colors whitespace-nowrap"
              >
                {isAr ? "سابقة الأعمال" : "Projects"}
              </Link>
            </li>
            <li aria-hidden="true">
              <span className="block h-1 w-1 rounded-full bg-white/35" />
            </li>
            <li>
              <Link
                href="/portfolio"
                className="text-xs sm:text-[13px] font-normal uppercase tracking-[0.18em] text-[#f6f2ea]/90 hover:text-white transition-colors whitespace-nowrap"
              >
                {isAr ? "ملف تعريف الشركة" : "Portfolio"}
              </Link>
            </li>
            <li aria-hidden="true">
              <span className="block h-1 w-1 rounded-full bg-white/35" />
            </li>
            <li>
              <Link
                href="/?view=services"
                onClick={handleSectionClick("services-section", "ktc:openServices", 24)}
                className="text-xs sm:text-[13px] font-normal uppercase tracking-[0.18em] text-[#f6f2ea]/90 hover:text-white transition-colors whitespace-nowrap"
              >
                {isAr ? "الخدمات" : "Services"}
              </Link>
            </li>
            <li aria-hidden="true">
              <span className="block h-1 w-1 rounded-full bg-white/35" />
            </li>
            <li>
              <Link
                href="/?view=about"
                onClick={handleSectionClick("about-section", "ktc:openAbout")}
                className="text-xs sm:text-[13px] font-normal uppercase tracking-[0.18em] text-[#f6f2ea]/90 hover:text-white transition-colors whitespace-nowrap"
              >
                {isAr ? "عن الشركة" : "About"}
              </Link>
            </li>
            <li aria-hidden="true">
              <span className="block h-1 w-1 rounded-full bg-white/35" />
            </li>
            <li>
              <button
                type="button"
                onClick={() => setContactModalOpen(true)}
                className="inline-flex items-center justify-center rounded-full border border-[#DF9926]/80 bg-white/[0.06] px-4 py-1.5 text-xs sm:text-[13px] font-normal uppercase tracking-[0.18em] text-[#f6f2ea] hover:bg-[#DF9926]/20 hover:border-[#DF9926] transition-colors whitespace-nowrap cursor-pointer"
              >
                {isAr ? "تواصل معنا" : "Contact Us"}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={toggleLang}
                aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs sm:text-[13px] font-medium tracking-wide text-[#f6f2ea] hover:bg-white/20 hover:border-white/45 transition-colors whitespace-nowrap cursor-pointer"
              >
                {isAr ? "EN" : "العربية"}
              </button>
            </li>
          </ul>

          {/* Mobile Right: Glassy Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={isAr ? "فتح القائمة" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex sm:hidden items-center justify-center rounded-full border border-white/25 bg-white/10 p-2 text-[#f6f2ea] backdrop-blur-xl hover:bg-white/20 transition cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </nav>

        {/* Desktop/Laptop: Oman & Egypt Location Pills under Contact Us / Language */}
        <div className="hidden sm:flex items-center justify-end gap-2 mt-2 pe-2">
          <a
            href="https://maps.google.com/?q=Oman"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f6f2ea]/90 backdrop-blur-2xl shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:border-[#DF9926]/80 hover:bg-white/15 transition"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3 w-3 text-[#DF9926]"
              aria-hidden="true"
            >
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>{isAr ? "عُمان" : "Oman"}</span>
          </a>
          <a
            href="https://maps.google.com/?q=Egypt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.08] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f6f2ea]/90 backdrop-blur-2xl shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:border-[#DF9926]/80 hover:bg-white/15 transition"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3 w-3 text-[#DF9926]"
              aria-hidden="true"
            >
              <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
              <circle cx="12" cy="11" r="2.2" />
            </svg>
            <span>{isAr ? "مصر" : "Egypt"}</span>
          </a>
        </div>
      </motion.header>

      {/* Mobile Glassy Transparent Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[85] bg-black/35 backdrop-blur-sm sm:hidden"
          >
            <motion.aside
              onClick={(e) => e.stopPropagation()}
              initial={{ x: isAr ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? "-100%" : "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              aria-label={isAr ? "القائمة الجانبية" : "Mobile navigation"}
              className={`fixed top-0 bottom-0 w-[min(78vw,300px)] bg-white/[0.08] backdrop-blur-2xl p-6 flex flex-col justify-between overflow-y-auto shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.2)] ${
                isAr
                  ? "left-0 border-r border-white/20"
                  : "right-0 border-l border-white/20"
              }`}
            >
              <div className="space-y-6">
                {/* Sidebar Header */}
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div className="flex items-center gap-2.5 min-w-0" dir={isAr ? "rtl" : "ltr"}>
                    <Image
                      src="/images/brand-logo.png"
                      alt={isAr ? "شعار بناة العنصر الأول" : "First Element Builders logo"}
                      width={52}
                      height={32}
                      className="h-7 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] shrink-0"
                    />
                    <div className="min-w-0">
                      <span
                        className={`block font-serif text-xl font-light text-[#f6f2ea] ${
                          isAr ? "tracking-normal" : "tracking-[0.2em]"
                        }`}
                      >
                        {isAr ? "بناة العنصر الأول" : "FIRST-EB"}
                      </span>
                      <span
                        className={`block mt-0.5 text-[9.5px] leading-tight font-semibold uppercase text-[#f3b64a] ${
                          isAr ? "tracking-normal" : "tracking-[0.22em]"
                        }`}
                      >
                        {isAr ? (
                          "عمارة ومقاولات شبكات"
                        ) : (
                          <>
                            Arch. &amp; network
                            <br />
                            Contrac.
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label={isAr ? "إغلاق القائمة" : "Close menu"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#f6f2ea] hover:bg-white/20 transition cursor-pointer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                  </button>
                </div>

                {/* Sidebar Links + Primary Actions grouped cleanly */}
                <ul className="flex flex-col gap-2.5">
                  <li>
                    <Link
                      href="/?view=home"
                      onClick={(e) => {
                        setMobileOpen(false);
                        handleHomeClick(e);
                      }}
                      className="block rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#f6f2ea] hover:bg-white/15 transition"
                    >
                      {isAr ? "الرئيسية" : "Home"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/projects"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#f6f2ea] hover:bg-white/15 transition"
                    >
                      {isAr ? "سابقة الأعمال" : "Projects"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/portfolio"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#f6f2ea] hover:bg-white/15 transition"
                    >
                      {isAr ? "ملف تعريف الشركة" : "Portfolio"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/?view=services"
                      onClick={(e) => {
                        setMobileOpen(false);
                        handleSectionClick("services-section", "ktc:openServices", 24)(e);
                      }}
                      className="block rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#f6f2ea] hover:bg-white/15 transition"
                    >
                      {isAr ? "الخدمات" : "Services"}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/?view=about"
                      onClick={(e) => {
                        setMobileOpen(false);
                        handleSectionClick("about-section", "ktc:openAbout")(e);
                      }}
                      className="block rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-medium uppercase tracking-[0.18em] text-[#f6f2ea] hover:bg-white/15 transition"
                    >
                      {isAr ? "عن الشركة" : "About"}
                    </Link>
                  </li>
                </ul>

                <div className="space-y-2.5 border-t border-white/15 pt-5">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setContactModalOpen(true);
                    }}
                    className="w-full flex items-center justify-center rounded-full border border-[#DF9926]/80 bg-[#DF9926]/15 px-4 py-3 text-xs font-medium uppercase tracking-[0.22em] text-[#f6f2ea] hover:bg-[#DF9926]/30 transition cursor-pointer"
                  >
                    {isAr ? "تواصل معنا" : "Contact Us"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleLang();
                      setMobileOpen(false);
                    }}
                    className="w-full flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-medium tracking-wide text-[#f6f2ea] hover:bg-white/20 transition cursor-pointer"
                  >
                    {isAr ? "English (EN)" : "العربية"}
                  </button>

                  {/* Location Buttons: Oman & Egypt */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href="https://maps.google.com/?q=Oman"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#f6f2ea]/90 hover:border-[#DF9926]/70 hover:bg-white/15 transition"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5 text-[#DF9926]"
                        aria-hidden="true"
                      >
                        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                        <circle cx="12" cy="11" r="2.2" />
                      </svg>
                      <span>{isAr ? "عُمان" : "Oman"}</span>
                    </a>
                    <a
                      href="https://maps.google.com/?q=Egypt"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#f6f2ea]/90 hover:border-[#DF9926]/70 hover:bg-white/15 transition"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5 text-[#DF9926]"
                        aria-hidden="true"
                      >
                        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                        <circle cx="12" cy="11" r="2.2" />
                      </svg>
                      <span>{isAr ? "مصر" : "Egypt"}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Subtle Brand Footer */}
              <div className="pt-6 border-t border-white/10 text-[10px] uppercase tracking-[0.2em] text-[#f6f2ea]/55">
                {isAr
                  ? "بناة العنصر الأول · حلول متكاملة"
                  : "First Element Builders"}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <ContactRegionModal
        open={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </>
  );
}
