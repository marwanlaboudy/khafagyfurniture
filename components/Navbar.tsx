"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const WHATSAPP_URL = `https://wa.me/201022667664?text=${encodeURIComponent(
  "كنت حابب أتواصل معاكم"
)}`;

export default function Navbar() {
  const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("about-section");
    if (!target) {
      if (window.location.pathname === "/") {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("ktc:openAbout"));
      }
      return;
    }

    e.preventDefault();
    const startY = window.scrollY;
    const targetY = target.getBoundingClientRect().top + window.scrollY;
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

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-[70] w-[min(94vw,1220px)]"
    >
      <nav
        aria-label="Primary"
        className="flex items-center justify-between gap-3 rounded-full border border-white/20 bg-[#1a1d24]/55 px-4 sm:px-7 py-2.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
      >
        {/* Left: Brand */}
        <Link href="/" className="flex items-center gap-3 sm:gap-4 shrink-0">
          <span className="font-serif text-xl sm:text-[26px] font-light tracking-[0.2em] text-[#f6f2ea]">
            KTC
          </span>
          <span className="hidden sm:block h-5 w-px bg-white/25" aria-hidden="true" />
          <span className="hidden sm:inline-block text-[9.5px] font-normal uppercase tracking-[0.32em] text-[#f6f2ea]/80">
            Architecture &amp; Design
          </span>
        </Link>

        {/* Right: Projects · About · Contact Us */}
        <ul className="flex items-center gap-2.5 sm:gap-5">
          <li>
            <Link
              href="/projects"
              className="text-[9.5px] sm:text-[10.5px] font-normal uppercase tracking-[0.18em] sm:tracking-[0.26em] text-[#f6f2ea]/90 hover:text-white transition-colors"
            >
              Projects
            </Link>
          </li>
          <li aria-hidden="true">
            <span className="block h-1 w-1 rounded-full bg-white/35" />
          </li>
          <li>
            <Link
              href="/?view=about"
              onClick={handleAboutClick}
              className="text-[9.5px] sm:text-[10.5px] font-normal uppercase tracking-[0.18em] sm:tracking-[0.26em] text-[#f6f2ea]/90 hover:text-white transition-colors"
            >
              About
            </Link>
          </li>
          <li aria-hidden="true">
            <span className="block h-1 w-1 rounded-full bg-white/35" />
          </li>
          <li>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#DF9926]/80 bg-black/25 px-3 sm:px-4 py-1.5 text-[9.5px] sm:text-[10.5px] font-normal uppercase tracking-[0.16em] sm:tracking-[0.24em] text-[#f6f2ea] hover:bg-[#DF9926]/20 hover:border-[#DF9926] transition-colors whitespace-nowrap"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </nav>
    </motion.header>
  );
}
