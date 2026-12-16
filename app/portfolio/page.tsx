"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/context/LanguageContext";

type PortfolioCategory =
  | "all"
  | "architecture"
  | "interiors"
  | "smart";

interface PortfolioItem {
  id: string;
  categoryKey: Exclude<PortfolioCategory, "all">;
  categoryEn: string;
  categoryAr: string;
  titleEn: string;
  titleAr: string;
  locationEn: string;
  locationAr: string;
  summaryEn: string;
  summaryAr: string;
  image: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "villa-residence",
    categoryKey: "architecture",
    categoryEn: "Architecture & Build",
    categoryAr: "العمارة والبناء",
    titleEn: "FIRST-EB Flagship Residence",
    titleAr: "مقر FIRST-EB الرئيسي",
    locationEn: "Turnkey Villa · Civil & Facade",
    locationAr: "فيلا متكاملة · أعمال مدنية وواجهة",
    summaryEn:
      "Ground-up structural execution, warm architectural lighting, and bespoke facade detailing engineered for enduring presence.",
    summaryAr:
      "تنفيذ إنشائي متكامل مع إضاءة معمارية دافئة وتفاصيل واجهة مصممة خصيصًا لتدوم.",
    image: "/assets/transition/villa-final-hq.webp",
  },
  {
    id: "living-curation",
    categoryKey: "interiors",
    categoryEn: "Interiors & Furniture",
    categoryAr: "التصميم الداخلي والأثاث",
    titleEn: "Bespoke Living & Furniture Suite",
    titleAr: "جناح المعيشة والأثاث المخصص",
    locationEn: "Custom Joinery · Spatial Curation",
    locationAr: "نجارة مخصصة · تنسيق المساحات",
    summaryEn:
      "Tailored timber finishes, sculptural seating, and warm ambient layering crafted around modern family living.",
    summaryAr:
      "تشطيبات خشبية مصممة خصيصًا ومفروشات فاخرة وتوزيع إضاءة دافئ يناسب الحياة العصرية.",
    image: "/images/services/02-interior.jpg",
  },
  {
    id: "smart-lighting-suite",
    categoryKey: "smart",
    categoryEn: "Smart Living & Energy",
    categoryAr: "الحياة الذكية والطاقة",
    titleEn: "Voice-Controlled Smart Lighting",
    titleAr: "إضاءة ذكية بالتحكم الصوتي",
    locationEn: "Automation · Scene Control",
    locationAr: "أتمتة · تحكم بالمشاهد",
    summaryEn:
      "Seamless scene transitions, app and voice dimming, and automated architectural lighting tailored to every hour of the day.",
    summaryAr:
      "انتقال سلس بين مشاهد الإضاءة، وتحكم بالصوت والتطبيق، وإضاءة معمارية مبرمجة لكل وقت.",
    image: "/images/services/05-smarthome.jpg",
  },
  {
    id: "civil-structures",
    categoryKey: "architecture",
    categoryEn: "Architecture & Build",
    categoryAr: "العمارة والبناء",
    titleEn: "Commercial & Residential Contracting",
    titleAr: "المقاولات التجارية والسكنية",
    locationEn: "Structural Works · Supervision",
    locationAr: "أعمال إنشائية · إشراف هندسي",
    summaryEn:
      "End-to-end civil contracting, structural reinforcement, and full site execution delivered to strict engineering standards.",
    summaryAr:
      "مقاولات مدنية شاملة، وتدعيم إنشائي، وتنفيذ مواقع متكامل وفق أعلى المعايير الهندسية.",
    image: "/images/services/01-construction.jpg",
  },
  {
    id: "solar-integration",
    categoryKey: "smart",
    categoryEn: "Smart Living & Energy",
    categoryAr: "الحياة الذكية والطاقة",
    titleEn: "Solar Power & Clean Energy Systems",
    titleAr: "أنظمة الطاقة الشمسية النظيفة",
    locationEn: "Renewable Energy · Equipment Supply",
    locationAr: "طاقة متجددة · توريد وتركيب",
    summaryEn:
      "High-efficiency photovoltaic arrays, hybrid inverters, and reliable clean energy storage for villas and enterprise sites.",
    summaryAr:
      "ألواح شمسية عالية الكفاءة، ومحولات هجينة، وحلول تخزين طاقة موثوقة للفلل والمنشآت.",
    image: "/images/services/03-solar.jpg",
  },
  {
    id: "enterprise-security",
    categoryKey: "smart",
    categoryEn: "Smart Living & Energy",
    categoryAr: "الحياة الذكية والطاقة",
    titleEn: "Perimeter Security & Live Monitoring",
    titleAr: "أمن المحيط والمراقبة المباشرة",
    locationEn: "CCTV · Access Control",
    locationAr: "كاميرات مراقبة · تحكم بالدخول",
    summaryEn:
      "Discreet 24/7 surveillance, smart gate access, and unified mobile monitoring protecting every entrance and interior zone.",
    summaryAr:
      "مراقبة ذكية على مدار الساعة، وتحكم بالبوابات، ومتابعة مباشرة عبر الجوال لحماية كل مدخل.",
    image: "/images/services/04-security.jpg",
  },
];

export default function PortfolioPage() {
  const { isAr } = useLanguage();
  const [filter, setFilter] = useState<PortfolioCategory>("all");

  const filters: { key: PortfolioCategory; labelEn: string; labelAr: string }[] = [
    { key: "all", labelEn: "All Works", labelAr: "جميع الأعمال" },
    { key: "architecture", labelEn: "Architecture & Build", labelAr: "العمارة والبناء" },
    { key: "interiors", labelEn: "Interiors & Furniture", labelAr: "التصميم الداخلي والأثاث" },
    { key: "smart", labelEn: "Smart Living & Energy", labelAr: "الحياة الذكية والطاقة" },
  ];

  const visibleItems =
    filter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.categoryKey === filter);

  return (
    <div className="min-h-screen bg-[#181512] text-[#D7C9B4]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 sm:px-10 pt-32 sm:pt-36 pb-24 space-y-12">
        {/* Header */}
        <header className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#B6935B]" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "معرض الأعمال" : "Portfolio"}
            </p>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-[#E6DAC7]">
            {isAr ? (
              <>
                أعمال مختارة{" "}
                <span className="italic font-normal text-[#B6935B]">بدقة وإتقان.</span>
              </>
            ) : (
              <>
                Selected Works,{" "}
                <span className="italic font-normal text-[#B6935B]">Built to Endure.</span>
              </>
            )}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/80 font-light">
            {isAr
              ? "استعرض نماذج من مشاريعنا في المقاولات المدنية، والتصميم الداخلي والأثاث المخصص، والإضاءة الذكية، وحلول الطاقة والأمان."
              : "Explore our multidisciplinary portfolio spanning civil contracting, bespoke interiors and custom furniture, smart lighting, solar energy, and security."}
          </p>
        </header>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={`rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition cursor-pointer ${
                  active
                    ? "border-[#DF9926] bg-[#DF9926]/15 text-[#EFE6D8]"
                    : "border-[#D7C9B4]/20 bg-[#221D19] text-[#D7C9B4]/75 hover:border-[#B6935B]/60 hover:text-[#EFE6D8]"
                }`}
              >
                {isAr ? f.labelAr : f.labelEn}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[#D7C9B4]/15 bg-[#221D19] transition hover:border-[#B6935B]/60 flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#120f0d]">
                <img
                  src={item.image}
                  alt={isAr ? item.titleAr : item.titleEn}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 start-3 rounded-full border border-white/20 bg-black/50 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#EFE6D8]">
                  {isAr ? item.categoryAr : item.categoryEn}
                </span>
              </div>

              <div className="p-6 space-y-2.5 flex-1 flex flex-col">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#B6935B]">
                  {isAr ? item.locationAr : item.locationEn}
                </p>
                <h2 className="text-xl font-medium text-[#EFE6D8]">
                  {isAr ? item.titleAr : item.titleEn}
                </h2>
                <p className="text-sm leading-relaxed text-[#D7C9B4]/75 font-light">
                  {isAr ? item.summaryAr : item.summaryEn}
                </p>
              </div>
            </article>
          ))}
        </section>

        {/* Bottom CTA */}
        <div className="rounded-3xl border border-[#B6935B]/35 bg-gradient-to-br from-[#27211B] to-[#1A1613] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B6935B]">
              {isAr ? "جولة تفاعلية" : "Interactive Showcase"}
            </p>
            <h3 className="text-2xl sm:text-3xl font-light text-[#EFE6D8]">
              {isAr ? "استكشف التجربة التفاعلية الكاملة" : "Experience the Interactive Residence"}
            </h3>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#B6935B] bg-[#D7C9B4] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#181512] hover:bg-[#EFE6D8] transition shrink-0"
          >
            {isAr ? "العودة إلى الرئيسية" : "Explore Residence"}
          </Link>
        </div>
      </main>
    </div>
  );
}
