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
import {
  EGYPT_WHATSAPP_URL,
  OMAN_WHATSAPP_URL,
  openContactChooser,
} from "@/components/ContactRegionModal";
import { useLanguage } from "@/context/LanguageContext";

const WHATSAPP_URL = `https://wa.me/96879990301?text=${encodeURIComponent(
  "كنت حابب أتواصل معاكم"
)}`;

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

const EXPERIENCE_EN = [
  {
    years: "20+ Years",
    text: "Supporting multi-industrial corporates to develop, build, and implement IT strategies for core operations, customer relation management and billing, call centers, and construction management.",
  },
  {
    years: "10+ Years",
    text: "Designing, building, and finishing residential and commercial spaces—either in small updates or in a full renovation.",
  },
  {
    years: "20+ Years",
    text: "Security and smart home solutions starting from initial ideas up to the closure and delivery of the projects.",
  },
  {
    years: "15+ Years",
    text: "Interior designing—whatever the area of your space is, we give you out-of-the-box creative ideas.",
  },
  {
    years: "Trained Team",
    text: "A fully well-trained team of engineers and technicians, as we believe that experience is the key for profession.",
  },
];

const EXPERIENCE_AR = [
  {
    years: "+20 سنة",
    text: "دعم الشركات متعددة الصناعات لتطوير وبناء وتنفيذ استراتيجيات تكنولوجيا المعلومات للعمليات الأساسية وإدارة علاقات العملاء والفوترة ومراكز الاتصال وإدارة البناء.",
  },
  {
    years: "+10 سنوات",
    text: "تصميم وبناء وتشطيب المساحات السكنية والتجارية—سواء في تحديثات بسيطة أو تجديد شامل.",
  },
  {
    years: "+20 سنة",
    text: "حلول الأمان والمنازل الذكية بدءًا من الفكرة الأولى وحتى إغلاق وتسليم المشاريع.",
  },
  {
    years: "+15 سنة",
    text: "التصميم الداخلي—مهما كانت مساحة موقعك، نقدم لك أفكارًا إبداعية مبتكرة وخارج الصندوق.",
  },
  {
    years: "فريق مدرّب",
    text: "فريق متكامل ومدرّب على أعلى مستوى من المهندسين والفنيين لإيماننا بأن الخبرة هي مفتاح الاحتراف.",
  },
];

const MILESTONES_EN = [
  { year: "2017", title: "Achieving our first project" },
  { year: "2020", title: "Start going global" },
  { year: "2022", title: "Hitting a big growth" },
  { year: "2024", title: "Achieving our Alliance agreements" },
];

const MILESTONES_AR = [
  { year: "2017", title: "إنجاز أول مشروع لنا" },
  { year: "2020", title: "بداية التوسع العالمي" },
  { year: "2022", title: "تحقيق نمو كبير" },
  { year: "2024", title: "إبرام اتفاقيات التحالف الاستراتيجية" },
];

const SECURITY_ITEMS_EN = [
  {
    title: "CCTV Surveillance Services",
    body: "We design, install, service, and monitor the ideal video system for your requirements for any scope of area whether it's residential, commercial, or industrial.",
  },
  {
    title: "Access Control Solutions",
    body: "One of the most dependable ways to safeguard your assets, information, and data. We design and install access control systems securing IT servers, rooms, storage closets, elevators, doors, and garages with gate automation.",
  },
  {
    title: "Audio Visual & Interactive Display Solutions",
    body: "Aligned with your organization strategy, we design and deliver systems allowing users to make visual presentations and control on-screen data through digital touchscreen interactions.",
  },
  {
    title: "Public Address, Conference & Classroom Services",
    body: "Exceptional communication with unmatched management ease—seamless audio-visual experiences for meeting rooms and classrooms of all sizes, including in-person and remote audio and video conferences.",
  },
  {
    title: "Networking Solutions",
    body: "Network consulting and infrastructure solutions that help companies implement new technologies, increase efficiency, and align their infrastructure with business goals.",
  },
];

const SECURITY_ITEMS_AR = [
  {
    title: "خدمات كاميرات المراقبة (CCTV)",
    body: "نصمم ونركب ونصين ونراقب نظام الفيديو المثالي لمتطلباتك لأي مساحة سواء كانت سكنية أو تجارية أو صناعية.",
  },
  {
    title: "حلول أنظمة التحكم",
    body: "أحد أكثر الطرق موثوقية لحماية أصولك ومعلوماتك. نصمم ونركب أنظمة التحكم لتأمين غرف الخوادم والغرف والمصاعد والأبواب والجراجات مع أتمتة البوابات.",
  },
  {
    title: "حلول الصوتيات والشاشات التفاعلية",
    body: "نصمم ونقدم أنظمة متطورة تتيح للمستخدمين تقديم عروض مرئية والتحكم في البيانات عبر شاشات اللمس الرقمية.",
  },
  {
    title: "النداء العام وقاعات المؤتمرات والفصول",
    body: "تواصل استثنائي بإدارة سلسة—تجارب سمعية وبصرية متكاملة لغرف الاجتماعات والفصول الدراسية بجميع أحجامها حضوريًا وعن بُعد.",
  },
  {
    title: "حلول الشبكات",
    body: "استشارات وحلول البنية التحتية للشبكات التي تمكّن الشركات من تطبيق التقنيات الحديثة وزيادة الكفاءة ومواءمة البنية التحتية مع أهداف العمل.",
  },
];

const SMART_HOME_DEVICES_EN = [
  "Wireless speakers systems",
  "Thermostats",
  "ACs",
  "Home security and monitoring system",
  "Lighting",
  "Smoke/CO detectors",
  "Refrigerators",
  "Gate automation",
  "Any other device that can be connected to electricity",
];

const SMART_HOME_DEVICES_AR = [
  "أنظمة السماعات اللاسلكية",
  "منظمات الحرارة (Thermostats)",
  "أجهزة التكييف",
  "أنظمة أمان ومراقبة المنزل",
  "الإضاءة الذكية",
  "كواشف الدخان وأول أكسيد الكربون",
  "الثلاجات والأجهزة المنزلية",
  "أتمتة البوابات",
  "أي جهاز آخر يمكن توصيله بالكهرباء",
];

const CLIENT_LOGOS = [
  { src: "/images/portfolio/client-ezzsteel.jpg", name: "Ezz Steel · حديد عز" },
  {
    src: "/images/portfolio/client-ue.jpg",
    name: "Upper Egypt for Food Industries",
  },
  { src: "/images/portfolio/client-gissah.jpg", name: "Gissah · قصة" },
  { src: "/images/portfolio/client-mosque.jpg", name: "Masjid Al-Haq · جامع الحق" },
  { src: "/images/portfolio/client-lekarma.jpg", name: "Le Karma" },
  { src: "/images/portfolio/client-almajed.jpg", name: "Almajed Oud · الماجد للعود" },
  { src: "/images/portfolio/client-green.jpg", name: "Partner Mark" },
  { src: "/images/portfolio/client-qsf.jpg", name: "QSF" },
  { src: "/images/portfolio/client-jb.jpg", name: "Jawharat Bidiyah Resort" },
  { src: "/images/portfolio/client-hotshot.jpg", name: "Hot Shot Egypt" },
];

type GalleryCategory =
  | "living"
  | "bedrooms"
  | "bathrooms"
  | "workspaces"
  | "architecture";

const GALLERY_CATEGORIES: {
  id: GalleryCategory;
  labelEn: string;
  labelAr: string;
}[] = [
  { id: "living", labelEn: "Living & Dining", labelAr: "المعيشة والطعام" },
  { id: "bedrooms", labelEn: "Bedrooms & Suites", labelAr: "غرف النوم والملابس" },
  { id: "bathrooms", labelEn: "Bathrooms", labelAr: "الحمامات" },
  { id: "workspaces", labelEn: "Offices & Media", labelAr: "المكاتب والوسائط" },
  {
    id: "architecture",
    labelEn: "Architecture, Kitchens & Joinery",
    labelAr: "العمارة والمطابخ والأعمال الخشبية",
  },
];

const INTERIOR_GALLERY: {
  src: string;
  labelEn: string;
  labelAr: string;
  category: GalleryCategory;
}[] = [
  { src: "/images/portfolio/int-15-bath-dark.jpg", labelEn: "Dark Marble Vanity", labelAr: "حمام رخام داكن", category: "bathrooms" },
  { src: "/images/portfolio/int-15-office.jpg", labelEn: "Modern Open Office", labelAr: "مكتب عمل حديث", category: "workspaces" },
  { src: "/images/portfolio/int-15-bath-wood.jpg", labelEn: "Fluted Wood Bath", labelAr: "حمام خشب مضلع", category: "bathrooms" },
  { src: "/images/portfolio/int-15-bedroom.jpg", labelEn: "Minimalist Bedroom", labelAr: "غرفة نوم عصرية", category: "bedrooms" },
  { src: "/images/portfolio/int-15-hall.jpg", labelEn: "Ceremonial Prayer Hall", labelAr: "قاعة مصلّى", category: "living" },
  { src: "/images/portfolio/int-15-living.jpg", labelEn: "Contemporary Living Lounge", labelAr: "صالة معيشة عصرية", category: "living" },
  { src: "/images/portfolio/int-16-bath-modern.jpg", labelEn: "Architectural Walk-In Shower", labelAr: "حمام معماري حديث", category: "bathrooms" },
  { src: "/images/portfolio/int-16-dressing.jpg", labelEn: "Bespoke Wardrobe Suite", labelAr: "خزانة ملابس مخصصة", category: "bedrooms" },
  { src: "/images/portfolio/int-16-twin-bedroom.jpg", labelEn: "Twin Guest Bedroom", labelAr: "غرفة نوم ضيوف", category: "bedrooms" },
  { src: "/images/portfolio/int-16-lounge.jpg", labelEn: "Bright Family Living", labelAr: "معيشة عائلية مشرقة", category: "living" },
  { src: "/images/portfolio/int-16-arch-bath.jpg", labelEn: "Backlit Arch Powder Room", labelAr: "حمام ضيوف بإضاءة مخفية", category: "bathrooms" },
  { src: "/images/portfolio/int-17-study.jpg", labelEn: "Executive Home Study", labelAr: "مكتب تنفيذي منزلي", category: "workspaces" },
  { src: "/images/portfolio/int-17-stairs.jpg", labelEn: "Floating Timber Staircase", labelAr: "درج خشبي معلق", category: "architecture" },
  { src: "/images/portfolio/int-17-woodwall.jpg", labelEn: "Custom Timber Cladding", labelAr: "تجليد خشبي مخصص", category: "architecture" },
  { src: "/images/portfolio/int-17-sofa.jpg", labelEn: "Art-Framed Lounge", labelAr: "صالة جلوس فنية", category: "living" },
  { src: "/images/portfolio/int-17-boardroom.jpg", labelEn: "AV Executive Boardroom", labelAr: "قاعة اجتماعات ذكية", category: "workspaces" },
  { src: "/images/portfolio/int-17-dining.jpg", labelEn: "Open Dining & Living", labelAr: "غرفة طعام ومعيشة مفتوحة", category: "living" },
  { src: "/images/portfolio/int-18-handchair.jpg", labelEn: "Sculptural Timber Chair", labelAr: "كرسي خشبي منحوت", category: "architecture" },
  { src: "/images/portfolio/int-18-slats-prep.jpg", labelEn: "Wood Slat Installation", labelAr: "تنفيذ شرائح خشبية", category: "architecture" },
  { src: "/images/portfolio/int-18-kitchenette.jpg", labelEn: "Compact Kitchenette", labelAr: "مطبخ عملي مدمج", category: "architecture" },
  { src: "/images/portfolio/int-18-railing.jpg", labelEn: "Granite & Wrought-Iron Entry", labelAr: "مدخل جرانيت وحديد مشغول", category: "architecture" },
  { src: "/images/portfolio/int-18-wood-counter.jpg", labelEn: "Live-Edge Timber Bar", labelAr: "بار خشب طبيعي", category: "architecture" },
  { src: "/images/portfolio/int-18-kids-room.jpg", labelEn: "Youth Bedroom & Vanity", labelAr: "غرفة نوم شبابية", category: "bedrooms" },
  { src: "/images/portfolio/int-18-wood-stairs.jpg", labelEn: "Crafted Oak Staircase", labelAr: "درج بلوط متقن", category: "architecture" },
  { src: "/images/portfolio/int-18-villa-facade.jpg", labelEn: "Classic Marble Villa Portico", labelAr: "واجهة فيلا كلاسيكية بالرخام", category: "architecture" },
  { src: "/images/portfolio/int-19-coffee-bar.jpg", labelEn: "Built-In Coffee Station", labelAr: "ركن قهوة مدمج", category: "architecture" },
  { src: "/images/portfolio/int-19-dining-pendant.jpg", labelEn: "Warm Pendant Dining", labelAr: "طاولة طعام بإضاءة دافئة", category: "living" },
  { src: "/images/portfolio/int-19-living-stairs.jpg", labelEn: "Duplex Living & Mezzanine", labelAr: "صالة دوبلكس وسلم داخلي", category: "living" },
  { src: "/images/portfolio/int-19-dining-wide.jpg", labelEn: "Double-Height Dining Hall", labelAr: "صالة طعام فسيحة", category: "living" },
  { src: "/images/portfolio/int-19-window-bed.jpg", labelEn: "Window-Seat Bedroom", labelAr: "غرفة نوم بجلسة شباك", category: "bedrooms" },
  { src: "/images/portfolio/int-19-walkin-closet.jpg", labelEn: "LED-Lit Walk-In Closet", labelAr: "غرفة ملابس بإضاءة LED", category: "bedrooms" },
  { src: "/images/portfolio/int-19-gaming-room.jpg", labelEn: "Modern Gaming & Media Studio", labelAr: "غرفة ألعاب ووسائط حديثة", category: "workspaces" },
  { src: "/images/portfolio/int-19-wardrobe-dark.jpg", labelEn: "Custom Corner Dressing", labelAr: "وحدة ملابس زاوية مخصصة", category: "bedrooms" },
];

export default function PortfolioPage() {
  const { isAr } = useLanguage();
  const [lightbox, setLightbox] = useState<{ src: string; label: string } | null>(
    null
  );
  const [activeCategory, setActiveCategory] = useState<"all" | GalleryCategory>(
    "all"
  );

  const experienceList = isAr ? EXPERIENCE_AR : EXPERIENCE_EN;
  const milestonesList = isAr ? MILESTONES_AR : MILESTONES_EN;
  const securityList = isAr ? SECURITY_ITEMS_AR : SECURITY_ITEMS_EN;
  const smartHomeDevices = isAr ? SMART_HOME_DEVICES_AR : SMART_HOME_DEVICES_EN;

  const visibleCategories =
    activeCategory === "all"
      ? GALLERY_CATEGORIES
      : GALLERY_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const heroShowcase = [
    {
      src: "/images/portfolio/int-18-villa-facade.jpg",
      tag: isAr ? "العمارة والتشطيبات" : "Architecture",
      label: isAr ? "واجهة فيلا كلاسيكية بالرخام" : "Classic Marble Villa Portico",
      span: "col-span-2",
    },
    {
      src: "/images/portfolio/int-15-living.jpg",
      tag: isAr ? "التصميم الداخلي" : "Interior Design",
      label: isAr ? "صالة معيشة عصرية" : "Contemporary Living Lounge",
      span: "",
    },
    {
      src: "/images/portfolio/sec-networking.jpg",
      tag: isAr ? "الشبكات والأمان" : "Security & Network",
      label: isAr ? "البنية التحتية للشبكات" : "Enterprise Networking",
      span: "",
    },
  ];

  const heroStats = [
    { value: "20+", label: isAr ? "سنة في الأنظمة والشبكات" : "Yrs IT & Security" },
    { value: "15+", label: isAr ? "سنة تصميم داخلي" : "Yrs Interior Design" },
    { value: "10+", label: isAr ? "سنوات مقاولات" : "Yrs Contracting" },
    { value: "33+", label: isAr ? "مساحة منفذة" : "Featured Spaces" },
  ];

  return (
    <section className="relative z-20 min-h-screen w-full overflow-x-clip bg-[#181512] text-[#D7C9B4] border-t border-[#D7C9B4]/10">
      <Navbar />

      {/* Warm subtle top ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-96"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(182,147,91,0.16), transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 pt-32 sm:pt-36 pb-24 space-y-28">
        {/* 1. Hero & About Us (Pages 1 & 3) */}
        <ScrollFadeBlock backdropText="PORTFOLIO · FIRST-EB" className="space-y-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left: Hook Headline, Stats & Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-[#B6935B]" />
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
                  {isAr
                    ? "بناة العنصر الأول · معرض الأعمال"
                    : "First Element Builders · Portfolio"}
                </p>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-[54px] font-light tracking-tight leading-[1.08] text-[#E6DAC7]">
                {isAr ? (
                  <>
                    نقدّم{" "}
                    <span className="font-semibold text-[#F4ECE0]">الاحترافية</span>{" "}
                    في{" "}
                    <span className="italic font-normal text-[#B6935B]">
                      مكانها الصحيح.
                    </span>
                  </>
                ) : (
                  <>
                    Delivering{" "}
                    <span className="font-semibold text-[#F4ECE0]">
                      Professionality
                    </span>{" "}
                    to Its{" "}
                    <span className="italic font-normal text-[#B6935B]">
                      Right Place.
                    </span>
                  </>
                )}
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/80 font-light max-w-xl">
                {isAr
                  ? "من البناء والتشطيبات الفاخرة والتصميم الداخلي إلى أنظمة الشبكات والأمان والطاقة الشمسية والمنازل الذكية—نجمع الهندسة والتقنية تحت سقف واحد."
                  : "From luxury civil contracting and bespoke interiors to enterprise networking, security, solar energy, and smart automation—bridging physical craft with intelligent technology."}
              </p>

              {/* Highlight Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#D7C9B4]/12 bg-[#221D19]/80 px-3.5 py-3"
                  >
                    <p className="text-xl sm:text-2xl font-semibold text-[#F4ECE0]">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#B6935B]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#portfolio-gallery"
                  className="inline-flex items-center justify-center rounded-full border border-[#B6935B] bg-[#D7C9B4] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#181512] hover:bg-[#EFE6D8] transition"
                >
                  {isAr ? "تصفح المعرض" : "Explore Gallery"}
                </a>
              <button
                type="button"
                onClick={openContactChooser}
                className="inline-flex items-center justify-center rounded-full border border-[#D7C9B4]/30 bg-[#221D19]/70 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#D7C9B4] hover:border-[#B6935B] hover:text-[#EFE6D8] transition cursor-pointer"
              >
                {isAr ? "اطلب استشارة" : "Book Consultation"}
              </button>
              </div>
            </div>

            {/* Right: Visual Bento Showcase */}
            <div className="lg:col-span-6 grid grid-cols-2 items-start gap-3.5">
              {heroShowcase.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() =>
                    setLightbox({ src: item.src, label: item.label })
                  }
                  className={`group relative ${item.span} overflow-hidden rounded-2xl border border-[#B6935B]/30 bg-[#221D19] text-start shadow-xl transition hover:border-[#B6935B] cursor-pointer`}
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="w-full h-auto block transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-[#181512]/20 to-transparent" />
                  <div className="absolute bottom-3 inset-x-4 space-y-0.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B6935B]">
                      {item.tag}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#F4ECE0]">
                      {item.label}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 pt-2">
            <div className="overflow-hidden rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] flex flex-col">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/services/01-construction.jpg",
                    label: isAr ? "المقاولات المدنية والعمارة" : "Civil Contracting & Architecture",
                  })
                }
                className="group relative w-full overflow-hidden cursor-pointer"
              >
                <img
                  src="/images/services/01-construction.jpg"
                  alt={isAr ? "المقاولات المدنية والعمارة" : "Civil Contracting & Architecture"}
                  className="w-full h-auto block transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221D19] via-transparent to-transparent" />
              </button>
              <div className="p-6 sm:p-8 pt-4 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B6935B]">
                  {isAr ? "من نحن" : "About Us"}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                  {isAr
                    ? "نحن مزوّد تقني مبتكر للغاية يقدم للشركات والمؤسسات والجهات الحكومية أحدث الحلول التقنية الذكية والخدمات الاستشارية."
                    : "We are a highly innovative technology provider that offers businesses, organizations & government cutting-edge intelligent technical solutions & consulting services."}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                  {isAr
                    ? "نتمتع بكفاءة فريدة لتقديم حلول المقاولات المدنية والتصميم الداخلي المتخصصة في التصميم السكني والتجاري على حد سواء."
                    : "We are uniquely qualified to deliver Civil contracting and interior designing solutions specializing in both residential and commercial design."}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                  {isAr
                    ? "نمتلك خبرة واسعة في أنظمة كاميرات المراقبة والأمان المصممة لمنع الدخول غير المصرح به ومراقبة النقاط الحساسة."
                    : "We are accomplished in providing CCTV security & surveillance systems designed to prevent any unauthorized access & monitor critical points."}
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#B6935B]/35 bg-gradient-to-br from-[#2B231C] via-[#221D19] to-[#1A1613] flex flex-col">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/portfolio/int-17-boardroom.jpg",
                    label: isAr ? "قاعات الاجتماعات والأنظمة الذكية" : "AV, IT & Smart Infrastructure",
                  })
                }
                className="group relative w-full overflow-hidden cursor-pointer"
              >
                <img
                  src="/images/portfolio/int-17-boardroom.jpg"
                  alt={isAr ? "قاعات الاجتماعات والأنظمة الذكية" : "AV, IT & Smart Infrastructure"}
                  className="w-full h-auto block transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221D19] via-transparent to-transparent" />
              </button>
              <div className="p-6 sm:p-8 pt-4 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B6935B]">
                  {isAr ? "التميز التقني والخبرة" : "Technical Excellence"}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                  {isAr
                    ? "نتميز في تقديم حلول تكنولوجيا المعلومات المتكاملة مثل أنظمة التحكم، والحلول السمعية والبصرية والشاشات التفاعلية، وأنظمة النداء العام، وقاعات المؤتمرات والفصول الدراسية، وأمان وأتمتة المنازل الذكية، والشبكات ومعدات الطاقة الشمسية وتوريدها."
                    : "We excel in providing IT-related solutions like Access control solutions, Audio Visual & interactive display solutions, Public access, Conference rooms & Classroom solutions, Smart home security & Automation solutions, Networking & Solar power equipment and supply."}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                  {isAr
                    ? "يمتلك فريقنا مهارات متطورة اكتسبها على مدار عقود من الخبرة ليس فقط في تكنولوجيا المعلومات والمقاولات، بل أيضًا في إدارة الأعمال عبر مختلف القطاعات الصناعية."
                    : "Our team is equipped with a highly developed skillset acquired over decades of experience not only in IT and Contracting, but also in business processes across a range of industry sectors."}
                </p>
              </div>
            </div>
          </div>
        </ScrollFadeBlock>

        {/* 2. Why Us? Mission & Vision (Page 4) */}
        <ScrollFadeBlock backdropText="WHY US · MISSION & VISION" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "لماذا نحن؟" : "Why Us?"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "الرسالة والرؤية" : "Mission & Vision"}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-[#B6935B]/40 bg-gradient-to-br from-[#2B231C] via-[#221D19] to-[#1A1613] flex flex-col">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/services/04-security.jpg",
                    label: isAr ? "الأمان والتحكم المتكامل" : "Integrated Security & Control",
                  })
                }
                className="group relative w-full overflow-hidden cursor-pointer"
              >
                <img
                  src="/images/services/04-security.jpg"
                  alt={isAr ? "الأمان والتحكم المتكامل" : "Integrated Security & Control"}
                  className="w-full h-auto block transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221D19] via-transparent to-transparent" />
              </button>
              <div className="p-6 sm:p-8 pt-4 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B6935B]">
                  {isAr ? "رسالتنا" : "Mission"}
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-[#E6DAC7] font-light">
                  {isAr
                    ? "تقديم أفضل خدمات الأمان والحلول المصممة خصيصًا، ومساعدة عملائنا على امتلاك تحكم إداري كامل بأقل جهد."
                    : "To offer the best security services and uniquely designed solutions. Helping our clients to have full managing control with the lowest effort."}
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] flex flex-col">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/services/02-interior.jpg",
                    label: isAr ? "التصميم الداخلي والهندسة" : "Bespoke Design & Engineering",
                  })
                }
                className="group relative w-full overflow-hidden cursor-pointer"
              >
                <img
                  src="/images/services/02-interior.jpg"
                  alt={isAr ? "التصميم الداخلي والهندسة" : "Bespoke Design & Engineering"}
                  className="w-full h-auto block transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#221D19] via-transparent to-transparent" />
              </button>
              <div className="p-6 sm:p-8 pt-4 space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B6935B]">
                  {isAr ? "رؤيتنا" : "Vision"}
                </p>
                <p className="text-base sm:text-lg leading-relaxed text-[#E6DAC7] font-light">
                  {isAr
                    ? "أن نكون الأفضل من خلال علاقات استراتيجية طويلة الأمد مع عملائنا وتوظيف معرفتنا الصناعية وتقنياتنا لتقديم أفضل الحلول لهم."
                    : "To be the best through long-term strategic relationships with our clients and utilizing our industry knowledge and technology to deliver the best solutions to our clients."}
                </p>
              </div>
            </div>
          </div>
        </ScrollFadeBlock>

        {/* 3. Our Experience (Page 5) */}
        <ScrollFadeBlock backdropText="OUR EXPERIENCE" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "سجل حافل" : "Track Record"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "خبرتنا" : "Our Experience"}
            </h2>
          </div>

          <div className="grid grid-cols-2 items-start gap-3.5 sm:gap-5">
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: "/images/portfolio/int-15-office.jpg",
                  label: isAr ? "مشاريع مؤسسية وتجارية متكاملة" : "20+ Years Across Industries",
                })
              }
              className="group relative w-full overflow-hidden rounded-2xl border border-[#D7C9B4]/15 text-start cursor-pointer"
            >
              <img
                src="/images/portfolio/int-15-office.jpg"
                alt={isAr ? "مشاريع مؤسسية وتجارية متكاملة" : "20+ Years Across Industries"}
                className="w-full h-auto block transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/85 via-transparent to-transparent" />
              <span className="absolute bottom-3 inset-x-4 text-[11px] sm:text-xs font-medium text-[#EFE6D8]">
                {isAr ? "مشاريع مؤسسية وتجارية متكاملة" : "20+ Years Across Industries"}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: "/images/portfolio/int-17-dining.jpg",
                  label: isAr ? "تشطيبات سكنية وتصميم داخلي" : "Residential & Commercial Delivery",
                })
              }
              className="group relative w-full overflow-hidden rounded-2xl border border-[#D7C9B4]/15 text-start cursor-pointer"
            >
              <img
                src="/images/portfolio/int-17-dining.jpg"
                alt={isAr ? "تشطيبات سكنية وتصميم داخلي" : "Residential & Commercial Delivery"}
                className="w-full h-auto block transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/85 via-transparent to-transparent" />
              <span className="absolute bottom-3 inset-x-4 text-[11px] sm:text-xs font-medium text-[#EFE6D8]">
                {isAr ? "تشطيبات سكنية وتصميم داخلي" : "Residential & Commercial Delivery"}
              </span>
            </button>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {experienceList.map((item) => (
              <div
                key={item.years + item.text.slice(0, 12)}
                className="rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-6 space-y-2.5"
              >
                <p className="text-lg font-semibold text-[#B6935B]">{item.years}</p>
                <p className="text-sm leading-relaxed text-[#D7C9B4]/80 font-light">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* 4. Our Milestones (Page 6) */}
        <ScrollFadeBlock backdropText="MILESTONES" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "مسيرتنا" : "Journey"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "أبرز المحطات" : "Our Milestones"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              setLightbox({
                src: "/images/portfolio/int-19-dining-wide.jpg",
                label: isAr ? "من التأسيس في 2017 إلى التحالفات العالمية 2024" : "2017 Foundations to 2024 Global Alliances",
              })
            }
            className="group relative w-full overflow-hidden rounded-2xl border border-[#B6935B]/30 text-start cursor-pointer"
          >
            <img
              src="/images/portfolio/int-19-dining-wide.jpg"
              alt={isAr ? "من التأسيس في 2017 إلى التحالفات العالمية 2024" : "2017 Foundations to 2024 Global Alliances"}
              className="w-full h-auto block transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/90 via-[#181512]/25 to-transparent" />
            <div className="absolute bottom-4 inset-x-5 flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-medium text-[#EFE6D8]">
                {isAr
                  ? "نمو متواصل من أول مشروع في 2017 إلى اتفاقيات التحالف الاستراتيجية"
                  : "Steady growth from our first 2017 project to 2024 global alliance agreements"}
              </p>
              <span className="hidden sm:inline-block shrink-0 rounded-full border border-[#B6935B]/50 bg-[#181512]/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#B6935B]">
                2017 – 2024
              </span>
            </div>
          </button>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {milestonesList.map((m) => (
              <div
                key={m.year}
                className="rounded-2xl border border-[#B6935B]/35 bg-gradient-to-br from-[#2B231C] to-[#1A1613] p-6 space-y-2"
              >
                <p className="text-3xl font-light tracking-tight text-[#B6935B]">
                  {m.year}
                </p>
                <p className="text-sm sm:text-base font-medium text-[#EFE6D8]">
                  {m.title}
                </p>
              </div>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* 5. Security & Network (Pages 8 & 9 + 4 photos) */}
        <ScrollFadeBlock backdropText="SECURITY & NETWORK" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "خدماتنا المقدمة · 01" : "Our Offered Services · 01"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "الأمان والشبكات" : "Security & Network"}
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              {securityList.map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-5 sm:p-6 space-y-1.5"
                >
                  <h3 className="text-base sm:text-lg font-medium text-[#EFE6D8]">
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D7C9B4]/80 font-light">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {[
                {
                  src: "/images/portfolio/sec-access-control.jpg",
                  label: isAr ? "أنظمة التحكم" : "Access Control Systems",
                },
                {
                  src: "/images/portfolio/sec-cctv.jpg",
                  label: isAr ? "كاميرات المراقبة" : "CCTV Surveillance",
                },
                {
                  src: "/images/portfolio/sec-networking.jpg",
                  label: isAr ? "البنية التحتية للشبكات" : "Enterprise Networking",
                },
                {
                  src: "/images/portfolio/sec-conference.jpg",
                  label: isAr ? "قاعات المؤتمرات والصوتيات" : "Conference & AV",
                },
              ].map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightbox(img)}
                  className="group relative w-full overflow-hidden rounded-xl border border-[#D7C9B4]/15 cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-auto block transition duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        </ScrollFadeBlock>

        {/* 6. Renovation & Interior Designing (Page 10 + 4 photos) */}
        <ScrollFadeBlock backdropText="RENOVATION & INTERIORS" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "خدماتنا المقدمة · 02" : "Our Offered Services · 02"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "التجديد والتصميم الداخلي" : "Renovation & Interior Designing"}
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              {[
                {
                  src: "/images/portfolio/reno-kitchen.jpg",
                  label: isAr ? "تصميم وتنفيذ المطابخ" : "Kitchen Renovation",
                },
                {
                  src: "/images/portfolio/reno-wardrobe.jpg",
                  label: isAr ? "غرف الملابس والنجارة" : "Custom Wardrobes",
                },
                {
                  src: "/images/portfolio/reno-commercial.jpg",
                  label: isAr ? "المساحات التجارية" : "Commercial Interiors",
                },
                {
                  src: "/images/portfolio/reno-bedroom.jpg",
                  label: isAr ? "تشطيب غرف النوم" : "Residential Bedrooms",
                },
              ].map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightbox(img)}
                  className="group relative w-full overflow-hidden rounded-xl border border-[#D7C9B4]/15 cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-auto block transition duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-7 space-y-4">
              <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                {isAr
                  ? "إعادة تأهيل المساحة الحالية أو تجديدها بالكامل وفقًا لطلب العميل، مع تنفيذ استراتيجية مدروسة للوضع القائم وحلول متكاملة تتناسب مع إمكانيات العميل."
                  : "Reworking the existing area or renewing the full area as per the client request—implementing a strategy of the existing situation and a fully studied solution as per the client capabilities."}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                {isAr
                  ? "تقديم خيارات متنوعة تتناسب مع ميزانية العميل واحتياجاته مع وضع ترشيد التكلفة كعنصر أساسي."
                  : "Giving a variety of options to match up with the client's budget and needs, putting cost efficiency as our valued priority."}
              </p>
              <ul className="space-y-2 pt-2 text-sm text-[#EFE6D8]">
                {(isAr
                  ? [
                      "التصميم المعماري والداخلي",
                      "تصنيع وتنفيذ الأثاث",
                      "متخصصون في التصميم السكني والتجاري",
                      "أعمال التشطيب المتكاملة لسلاسة المشروع وأفضل النتائج",
                      "حلول شاملة من البداية للنهاية",
                    ]
                  : [
                      "Design",
                      "Implementing furniture",
                      "Specialized in both residential and commercial designing",
                      "Finishing — skills to ensure smooth execution and greatest result",
                      "End-to-end solution",
                    ]
                ).map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollFadeBlock>

        {/* 7. Trading & Solar Systems (Pages 11 & 12 + 2 solar photos) */}
        <ScrollFadeBlock backdropText="TRADING & SOLAR" className="space-y-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Trading */}
            <div className="rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-7 sm:p-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
                {isAr ? "خدماتنا المقدمة · 03" : "Our Offered Services · 03"}
              </p>
              <h2 className="text-3xl font-light text-[#EFE6D8]">
                {isAr ? "التجارة والتوريد" : "Trading"}
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-[#D7C9B4]/85 font-light">
                {(isAr
                  ? [
                      "بيع وتوريد جميع مكونات خطوط خدماتنا مع أقصى ضمان لصالح عملائنا.",
                      "الحصول على صفقات حصرية من خلال تحالفاتنا لتقديم أفضل سعر مقابل أعلى جودة.",
                      "تنظيم فعاليات وعروض لبيع كافة المنتجات المرتبطة بخدماتنا لضمان أفضل صفقة لعملائنا.",
                      "البيع عبر المتاجر الإلكترونية مع تولّي كافة أعمال الشحن واللوجستيات بالكامل.",
                    ]
                  : [
                      "Selling all the components of our service lines along with the maximum warranty for the benefit of our client.",
                      "Getting exclusive deals through our alliances to match up the best price for the best quality.",
                      "Generating events selling all the items related to our services that guarantee a perfect deal to our clients.",
                      "Selling through online stores without the worry of logistics—handled completely for our clients.",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: "/images/portfolio/trading-products.jpg",
                    label: isAr
                      ? "منتجات التجارة والتوريد الذكية"
                      : "Trading & Smart Hardware Supply",
                  })
                }
                className="group relative w-full overflow-hidden rounded-xl border border-[#D7C9B4]/15 cursor-pointer"
              >
                <img
                  src="/images/portfolio/trading-products.jpg"
                  alt={
                    isAr
                      ? "منتجات التجارة والتوريد"
                      : "Trading & Smart Hardware Supply"
                  }
                  className="w-full h-auto block transition duration-500 group-hover:scale-105"
                />
              </button>
            </div>

            {/* Solar Systems */}
            <div className="rounded-2xl border border-[#B6935B]/35 bg-gradient-to-br from-[#2B231C] via-[#221D19] to-[#1A1613] p-7 sm:p-8 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
                  {isAr ? "خدماتنا المقدمة · 04" : "Our Offered Services · 04"}
                </p>
                <h2 className="text-3xl font-light text-[#EFE6D8]">
                  {isAr ? "أنظمة الطاقة الشمسية" : "Solar Systems"}
                </h2>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                {isAr
                  ? "متخصصون في توريد وتركيب أنظمة الطاقة الشمسية المتصلة والمنفصلة عن الشبكة (ON/OFF Grid) حسب طلب العميل."
                  : "We are specialized in delivering ON/OFF grid systems as per the client request."}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                {isAr
                  ? "نوفر حلول طاقة شمسية متكاملة للشركات، وإنارة الشوارع، والحدائق، والمنازل (ألواح شمسية، محولات، بطاريات، إضاءة شمسية، وحدات تحكم، وطلمبات شمسية للزراعة) بأسعار تنافسية."
                  : "We provide a full solar energy solution for your business, street lights, garden lights, and home (solar panels, inverters, batteries, solar lights, controllers, and solar pumps for agriculture) at an incredible price for both residential and business needs."}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                {[
                  {
                    src: "/images/portfolio/solar-ground.jpg",
                    label: isAr ? "محطة طاقة شمسية أرضية" : "Ground Solar Array",
                  },
                  {
                    src: "/images/portfolio/solar-roof.jpg",
                    label: isAr ? "ألواح طاقة شمسية" : "Solar Panel Installation",
                  },
                ].map((img) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setLightbox(img)}
                    className="group relative w-full overflow-hidden rounded-xl border border-[#D7C9B4]/15 cursor-pointer"
                  >
                    <img
                      src={img.src}
                      alt={img.label}
                      className="w-full h-auto block transition duration-500 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ScrollFadeBlock>

        {/* 8. Smart-Home & Automation (Page 13 + IoT photo) */}
        <ScrollFadeBlock backdropText="SMART HOME & AUTOMATION" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "خدماتنا المقدمة · 05" : "Our Offered Services · 05"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "المنزل الذكي والأتمتة" : "Smart-Home & Automation"}
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-7 sm:p-8 space-y-4">
              <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/85 font-light">
                {isAr
                  ? "يعتمد على أجهزة متصلة بإنترنت الأشياء (IoT) لأتمتة ومراقبة أنظمة المنزل، مما يتيح للمستخدمين التحكم والمراقبة عبر تطبيقات المنزل الذكي أو الهواتف الذكية."
                  : "Uses devices connected to the Internet of Things (IoT) to automate and monitor home systems, allowing users to control and monitor connected devices from smart home apps, smartphones, or other networked devices."}
              </p>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B6935B]">
                {isAr ? "يُستخدم في:" : "Can be used in:"}
              </p>
              <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#EFE6D8] font-light">
                {smartHomeDevices.map((device) => (
                  <li key={device} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                    <span>{device}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightbox({
                  src: "/images/portfolio/smarthome-iot.jpg",
                  label: isAr
                    ? "منظومة المنزل الذكي IoT"
                    : "Smart-Home IoT Control",
                })
              }
              className="lg:col-span-5 group relative w-full overflow-hidden rounded-2xl border border-[#B6935B]/35 cursor-pointer"
            >
              <img
                src="/images/portfolio/smarthome-iot.jpg"
                alt={isAr ? "منظومة المنزل الذكي" : "Smart-Home IoT Control"}
                className="w-full h-auto block transition duration-500 group-hover:scale-105"
              />
            </button>
          </div>
        </ScrollFadeBlock>

        {/* 9. Our Client Roster (Page 14 — all 10 client logos/photos) */}
        <ScrollFadeBlock backdropText="OUR CLIENT ROSTER" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "شركاء النجاح" : "Trusted Partners"}
            </p>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "قائمة عملائنا" : "Our Client Roster"}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.src}
                className="group overflow-hidden rounded-2xl border border-[#D7C9B4]/15 bg-[#EFE6D8] p-3 flex items-center justify-center aspect-[4/3] transition hover:border-[#B6935B]"
              >
                <img
                  src={client.src}
                  alt={client.name}
                  className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* 10. Interior Design Portfolio Gallery (Pages 15–19 — divided by space category) */}
        <ScrollFadeBlock
          id="portfolio-gallery"
          backdropText="INTERIOR DESIGN PORTFOLIO"
          className="space-y-10 scroll-mt-28"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
                {isAr
                  ? "أعمال منفذة ومصممة · 33 مشروعًا"
                  : "Selected Works · 33 Projects"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
                {isAr ? "معرض التصميم الداخلي" : "Interior Design Portfolio"}
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#D7C9B4]/60">
              {isAr ? "اضغط على أي صورة للتكبير" : "Click any photo to enlarge"}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-full border px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition cursor-pointer ${
                activeCategory === "all"
                  ? "border-[#B6935B] bg-[#B6935B]/20 text-[#F4ECE0]"
                  : "border-[#D7C9B4]/15 bg-[#221D19]/70 text-[#D7C9B4]/75 hover:border-[#B6935B]/50 hover:text-[#EFE6D8]"
              }`}
            >
              {isAr ? `الكل (${INTERIOR_GALLERY.length})` : `All (${INTERIOR_GALLERY.length})`}
            </button>
            {GALLERY_CATEGORIES.map((cat) => {
              const count = INTERIOR_GALLERY.filter(
                (item) => item.category === cat.id
              ).length;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-full border px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition cursor-pointer ${
                    isSelected
                      ? "border-[#B6935B] bg-[#B6935B]/20 text-[#F4ECE0]"
                      : "border-[#D7C9B4]/15 bg-[#221D19]/70 text-[#D7C9B4]/75 hover:border-[#B6935B]/50 hover:text-[#EFE6D8]"
                  }`}
                >
                  {isAr ? `${cat.labelAr} (${count})` : `${cat.labelEn} (${count})`}
                </button>
              );
            })}
          </div>

          {/* Divided Category Subsections */}
          <div className="space-y-12">
            {visibleCategories.map((cat, idx) => {
              const items = INTERIOR_GALLERY.filter(
                (item) => item.category === cat.id
              );
              const sectionNumber = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={cat.id}
                  className="space-y-5 pt-6 border-t border-[#D7C9B4]/12 first:pt-0 first:border-t-0"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold tracking-[0.25em] text-[#B6935B]">
                        {sectionNumber}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-light tracking-tight text-[#EFE6D8]">
                        {isAr ? cat.labelAr : cat.labelEn}
                      </h3>
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#D7C9B4]/55">
                      {isAr ? `${items.length} صور` : `${items.length} Photos`}
                    </span>
                  </div>

                  <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
                    {items.map((item) => {
                      const label = isAr ? item.labelAr : item.labelEn;
                      return (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setLightbox({ src: item.src, label })}
                          className="group relative mb-4 break-inside-avoid w-full block overflow-hidden rounded-2xl border border-[#D7C9B4]/15 text-start transition hover:border-[#B6935B]/70 cursor-pointer"
                        >
                          <img
                            src={item.src}
                            alt={label}
                            loading="lazy"
                            className="w-full h-auto block transition duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#181512]/85 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition" />
                          <span className="absolute bottom-3 inset-x-4 text-xs font-medium tracking-wide text-[#EFE6D8]">
                            {label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollFadeBlock>

        {/* 11. Our Contacts & Thank You (Pages 20 & 21) */}
        <ScrollFadeBlock
          backdropText="THANK YOU"
          className="rounded-3xl border border-[#B6935B]/40 bg-gradient-to-br from-[#27211B] to-[#1A1613] p-8 sm:p-10 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
                {isAr ? "شكرًا لكم" : "Thank You"}
              </p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
                {isAr ? "تواصل معنا" : "Our Contacts"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openContactChooser}
                className="inline-flex items-center justify-center rounded-full border border-[#B6935B] bg-[#D7C9B4] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#181512] hover:bg-[#EFE6D8] transition cursor-pointer"
              >
                {isAr ? "راسلنا على واتساب" : "WhatsApp Us"}
              </button>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-[#D7C9B4]/30 bg-[#181512]/60 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#D7C9B4] hover:border-[#B6935B] hover:text-[#EFE6D8] transition"
              >
                {isAr ? "استكشف مقر FIRST-EB" : "Explore FIRST-EB Residence"}
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-2 border-t border-[#D7C9B4]/12">
            <a
              href={EGYPT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#D7C9B4]/12 bg-[#181512]/65 p-5 hover:border-[#B6935B]/60 transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D7C9B4]/55">
                {isAr ? "واتساب · مصر" : "WhatsApp · Egypt"}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8]" dir="ltr">
                +20-1113846111
              </p>
            </a>

            <a
              href={OMAN_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#D7C9B4]/12 bg-[#181512]/65 p-5 hover:border-[#B6935B]/60 transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D7C9B4]/55">
                {isAr ? "واتساب · عُمان" : "WhatsApp · Oman"}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8]" dir="ltr">
                +968-79990301
              </p>
            </a>

            <a
              href="mailto:info@first-eb.com"
              className="rounded-xl border border-[#D7C9B4]/12 bg-[#181512]/65 p-5 hover:border-[#B6935B]/60 transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D7C9B4]/55">
                {isAr ? "البريد الإلكتروني" : "Email"}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8] break-all" dir="ltr">
                info@first-eb.com
              </p>
            </a>

            <a
              href="https://www.first-eb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#D7C9B4]/12 bg-[#181512]/65 p-5 hover:border-[#B6935B]/60 transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D7C9B4]/55">
                {isAr ? "الموقع الإلكتروني" : "Website"}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8]" dir="ltr">
                www.first-eb.com
              </p>
            </a>
          </div>
        </ScrollFadeBlock>
      </div>

      {/* Lightbox Modal for full-size photo inspection */}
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
