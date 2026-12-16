"use client";

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/context/LanguageContext";

function ScrollFadeBlock({
  children,
  className = "",
  id,
  backdropText,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  backdropText?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.96", "end 0.04"],
  });
  const springCfg = { stiffness: 52, damping: 22, mass: 1.05 };
  const rawOpacity = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [0, 1, 1, 0]);
  const rawY = useTransform(scrollYProgress, [0, 0.28, 0.72, 1], [38, 0, 0, -28]);
  const opacity = useSpring(rawOpacity, springCfg);
  const y = useSpring(rawY, springCfg);

  return (
    <motion.div
      ref={ref}
      id={id}
      style={{ opacity, y }}
      className={backdropText ? "relative" : `relative ${className}`}
    >
      {backdropText && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none relative left-1/2 -translate-x-1/2 w-screen overflow-hidden mb-6 py-2"
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="flex w-max whitespace-nowrap"
          >
            {[0, 1].map((copy) => (
              <span
                key={copy}
                style={{
                  WebkitTextStroke: "2px rgba(182, 147, 91, 0.65)",
                }}
                className="pr-14 text-6xl sm:text-8xl md:text-[118px] font-bold uppercase leading-none tracking-[0.06em] text-transparent"
              >
                {backdropText} &nbsp;·&nbsp; {backdropText} &nbsp;·&nbsp;
              </span>
            ))}
          </motion.div>
        </div>
      )}
      {backdropText ? (
        <div className={`relative z-10 ${className}`}>{children}</div>
      ) : (
        children
      )}
    </motion.div>
  );
}

function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  alt,
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div
      dir="ltr"
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#B6935B]/40 bg-[#120f0d] select-none"
    >
      {/* After image (full) */}
      <img
        src={afterSrc}
        alt={`${alt} - ${afterLabel}`}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Before image (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={beforeSrc}
          alt={`${alt} - ${beforeLabel}`}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Divider Line + Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#DF9926] shadow-[0_0_12px_rgba(223,153,38,0.9)]"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-[#f6f2ea]/60 bg-[#181512]/90 text-[#DF9926] shadow-lg text-xs font-bold">
          ↔
        </div>
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/20 bg-black/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#EFE6D8]">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full border border-[#DF9926]/60 bg-[#181512]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DF9926]">
        {afterLabel}
      </span>

      {/* Interactive Range Input */}
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${beforeLabel} / ${afterLabel}`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

export default function ProjectsPage() {
  const { isAr } = useLanguage();
  const [lightbox, setLightbox] = useState<{ src: string; label: string } | null>(
    null
  );

  return (
    <section className="relative z-20 min-h-screen w-full overflow-x-clip bg-[#181512] text-[#D7C9B4] border-t border-[#D7C9B4]/10">
      <Navbar />

      {/* Warm brass ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(182,147,91,0.16), transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 pt-32 sm:pt-36 pb-24 space-y-28">
        {/* Page Hero */}
        <ScrollFadeBlock backdropText="PROJECTS · FIRST-EB" className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#B6935B]" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "مشاريع FIRST-EB" : "FIRST-EB · Projects"}
            </p>
          </div>
          <h1 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-[#E6DAC7]">
            {isAr ? (
              <>
                مشاريع منفذة،{" "}
                <span className="italic font-normal text-[#B6935B]">
                  قبل وبعد التنفيذ.
                </span>
              </>
            ) : (
              <>
                Real Projects,{" "}
                <span className="italic font-normal text-[#B6935B]">
                  Built &amp; Delivered.
                </span>
              </>
            )}
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#D7C9B4]/80 font-light">
            {isAr
              ? "استعرض أعمالنا المنفذة في الأثاث المخصص (Green 5)، والمنازل الذكية والشبكات، وترميم جامع الحق، والبوابات الآلية في مطار عُمان."
              : "Explore our delivered projects across custom furniture (Green 5), smart-home & networking systems, the renovation of Masjid Al-Haq, and automated access gates at Oman Airport."}
          </p>
        </ScrollFadeBlock>

        {/* 1. FURNITURE — Green 5 (Finished / After Only) */}
        <ScrollFadeBlock backdropText="FURNITURE · GREEN 5" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "01 · Green 5" : "01 · Green 5"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "الأثاث" : "Furniture"}
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#D7C9B4]/80 font-light">
              {isAr
                ? "أثاث مخصص وتجهيز كامل للمساحات السكنية في مشروع Green 5."
                : "Tailored custom furniture and fully furnished residential living spaces delivered at Green 5."}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                src: "/images/projects/furniture-wardrobe-vanity.jpg",
                label: isAr ? "خزانة ملابس ووحدة تسريحة مخصصة" : "Custom Wardrobe & Vanity Unit",
              },
              {
                src: "/images/projects/furniture-tv-wall.jpg",
                label: isAr ? "وحدة تلفاز رخام وخشب مخصصة" : "Marble & Wood TV Wall Unit",
              },
              {
                src: "/images/projects/furniture-led-closet.jpg",
                label: isAr ? "خزانة ملابس بإضاءة LED مدمجة" : "LED-Lit Custom Closet",
              },
              {
                src: "/images/projects/furniture-archway.jpg",
                label: isAr ? "تجليد خشبي ومدخل ممر" : "Custom Timber Portal & Corridor",
              },
              {
                src: "/images/projects/furniture-console.jpg",
                label: isAr ? "وحدة كونسول وأرفف مدمجة" : "Built-In Console & Shelving",
              },
            ].map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightbox({ src: item.src, label: item.label })}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D7C9B4]/15 bg-[#221D19] text-start transition hover:border-[#B6935B]/70 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 inset-x-4 text-xs font-medium text-[#EFE6D8]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* 2. SMART HOME — From Network Folder */}
        <ScrollFadeBlock backdropText="SMART HOME" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "02 · البنية الذكية والتحكم" : "02 · Network & Smart Control"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "المنزل الذكي" : "Smart Home"}
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#D7C9B4]/80 font-light">
              {isAr
                ? "شاشات تحكم تفاعلية، وبنية شبكات منظمة، ومراقبة موحدة للأمان والإضاءة."
                : "Interactive wall control displays, structured enterprise networking racks, and unified multi-zone smart monitoring."}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                src: "/images/projects/smart-display.jpg",
                label: isAr ? "لوحة تحكم ذكية تفاعلية" : "Smart Interactive Control Hub",
              },
              {
                src: "/images/projects/smart-rack.jpg",
                label: isAr ? "خزانة الشبكات والأتمتة المركزية" : "Central Smart Network Rack",
              },
              {
                src: "/images/projects/smart-patch-panel.jpg",
                label: isAr ? "لوحة توزيع الشبكة والأتمتة" : "Structured Smart Patch Panel",
              },
            ].map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D7C9B4]/15 bg-[#221D19] text-start transition hover:border-[#B6935B]/70 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 inset-x-4 text-xs font-medium text-[#EFE6D8]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* 3. RENOVATION — Masjid Al-Haq */}
        <ScrollFadeBlock backdropText="RENOVATION · AL-HAQ" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "03 · جامع الحق" : "03 · Masjid Al-Haq"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "التجديد والترميم" : "Renovation"}
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#D7C9B4]/80 font-light">
              {isAr
                ? "إعادة تأهيل وتجديد جامع الحق بالكامل من مرحلة الإزالة والأعمال الإنشائية إلى التشطيب والإضاءة والصوتيات."
                : "Complete structural & interior renovation of Masjid Al-Haq—from demolition and ceiling prep to finished lighting, acoustics, and surveillance."}
            </p>
          </div>

          <BeforeAfterSlider
            beforeSrc="/images/projects/mosque-before-1.jpg"
            afterSrc="/images/projects/mosque-after-1.jpg"
            beforeLabel={isAr ? "قبل التجديد" : "Before"}
            afterLabel={isAr ? "بعد التجديد" : "After"}
            alt="Masjid Al-Haq Renovation"
          />

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                src: "/images/projects/mosque-before-2.jpg",
                label: isAr ? "أثناء أعمال التجديد والترميم" : "During Structural & Ceiling Works",
              },
              {
                src: "/images/projects/mosque-after-2.jpg",
                label: isAr ? "تشطيب القاعة والإضاءة والشاشات" : "Finished Hall, Lighting & Displays",
              },
              {
                src: "/images/projects/mosque-after-3.jpg",
                label: isAr ? "القاعة بعد الافتتاح والتسليم" : "Completed & Delivered Prayer Hall",
              },
            ].map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D7C9B4]/15 bg-[#221D19] text-start transition hover:border-[#B6935B]/70 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 inset-x-4 text-xs font-medium text-[#EFE6D8]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* 4. AUTOMATED GATES — Oman Airport */}
        <ScrollFadeBlock backdropText="AUTOMATED GATES · OMAN" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "04 · مطار عُمان" : "04 · Oman Airport"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "البوابات الآلية" : "Automated Gates"}
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#D7C9B4]/80 font-light">
              {isAr
                ? "تنفيذ بوابات الدخول الآلية وكاميرات التعرف على لوحات المركبات (ANPR) في مواقف مطار عُمان P2."
                : "Automated barrier gates and ANPR license-plate recognition cameras installed for vehicle access control at Oman Airports P2."}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                src: "/images/projects/oman-gate-1.jpg",
                label: isAr ? "ذراع البوابة الآلية · مطار عُمان P2" : "Automated Barrier Gate · Oman Airport P2",
              },
              {
                src: "/images/projects/oman-gate-2.jpg",
                label: isAr ? "كاميرا قراءة اللوحات ANPR" : "ANPR Gate Camera Integration",
              },
              {
                src: "/images/projects/oman-gate-3.jpg",
                label: isAr ? "مسار دخول المركبات الذكي" : "Smart Vehicle Entry Lane",
              },
            ].map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D7C9B4]/15 bg-[#221D19] text-start transition hover:border-[#B6935B]/70 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 inset-x-4 text-xs font-medium text-[#EFE6D8]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* 5. SECURITY — CCTV & Access Monitoring */}
        <ScrollFadeBlock backdropText="SECURITY · SURVEILLANCE" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "05 · الأمان والمراقبة" : "05 · Security & Surveillance"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "الأمان" : "Security"}
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#D7C9B4]/80 font-light">
              {isAr
                ? "أنظمة مراقبة بالكاميرات على مدار الساعة، والتحكم بالدخول، وغرف المراقبة المركزية."
                : "24/7 CCTV surveillance, unified multi-camera monitoring walls, and enterprise access control systems."}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                src: "/images/projects/smart-monitoring.jpg",
                label: isAr ? "شاشة المراقبة الأمنية الموحدة" : "Unified CCTV Monitoring Wall",
              },
              {
                src: "/images/projects/security-hikvision-matrix.jpg",
                label: isAr ? "مصفوفة كاميرات المراقبة (Hikvision)" : "Multi-Channel CCTV Matrix",
              },
              {
                src: "/images/projects/security-dual-monitors.jpg",
                label: isAr ? "غرفة المراقبة والتحكم المركزية" : "Dual-Screen Security Control Room",
              },
            ].map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D7C9B4]/15 bg-[#221D19] text-start transition hover:border-[#B6935B]/70 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 inset-x-4 text-xs font-medium text-[#EFE6D8]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* 6. SOLAR SYSTEMS */}
        <ScrollFadeBlock backdropText="SOLAR SYSTEMS" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "06 · الطاقة المتجددة" : "06 · Renewable Energy"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "أنظمة الطاقة الشمسية" : "Solar Systems"}
            </h2>
            <p className="max-w-2xl text-sm sm:text-base text-[#D7C9B4]/80 font-light">
              {isAr
                ? "تنفيذ محطات الطاقة الشمسية المتصلة والمنفصلة عن الشبكة للمنازل والمزارع والشركات."
                : "On-grid and off-grid solar power arrays engineered for residential villas, agricultural pumps, and commercial sites."}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                src: "/images/projects/solar-array.jpg",
                label: isAr ? "مصفوفة ألواح شمسية عالية الكفاءة" : "High-Efficiency Solar Array",
              },
              {
                src: "/images/portfolio/solar-ground.jpg",
                label: isAr ? "محطة طاقة شمسية أرضية" : "Ground-Mounted Solar Station",
              },
              {
                src: "/images/portfolio/solar-roof.jpg",
                label: isAr ? "تركيب ألواح شمسية متكاملة" : "Elevated Solar Panel Installation",
              },
            ].map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightbox(item)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#D7C9B4]/15 bg-[#221D19] text-start transition hover:border-[#B6935B]/70 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 inset-x-4 text-xs font-medium text-[#EFE6D8]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* Bottom CTA */}
        <div className="rounded-3xl border border-[#B6935B]/40 bg-gradient-to-br from-[#27211B] to-[#1A1613] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B6935B]">
              {isAr ? "استكشف المزيد" : "Explore More"}
            </p>
            <h3 className="text-2xl sm:text-3xl font-light text-[#EFE6D8]">
              {isAr ? "تصفح التجربة التفاعلية الكاملة" : "Experience the Interactive Residence"}
            </h3>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#B6935B] bg-[#D7C9B4] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#181512] hover:bg-[#EFE6D8] transition shrink-0"
          >
            {isAr ? "العودة إلى الرئيسية" : "Explore Residence"}
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-2xl border border-[#B6935B]/40 bg-[#181512] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close"
                className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:bg-black/85 transition cursor-pointer"
              >
                ✕
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.label}
                className="max-h-[80vh] w-full object-contain bg-black"
              />
              <div className="px-5 py-3 border-t border-[#D7C9B4]/15 text-sm text-[#EFE6D8]">
                {lightbox.label}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
