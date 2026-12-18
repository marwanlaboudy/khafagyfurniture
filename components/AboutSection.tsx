"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import ServicesCoverflow, { type ServiceItem } from "@/components/ServicesCoverflow";
import { useLanguage } from "@/context/LanguageContext";

const HIGHLIGHTS = [
  {
    label: "Our Heritage",
    value: "Decades of Experience",
    detail:
      "Built on decades of hands-on expertise across IT, civil contracting, and multi-sector business processes.",
  },
  {
    label: "Who We Serve",
    value: "Enterprise, Gov & Private",
    detail:
      "Delivering intelligent technical solutions, contracting, and consulting for businesses, organizations, government entities, and private residences.",
  },
  {
    label: "Core Promise",
    value: "Full Control, Low Effort",
    detail:
      "Uniquely designed security, automation, construction, and energy systems engineered for effortless management.",
  },
];

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    category: "Architecture & Spaces",
    title: "Interior Designing",
    description:
      "Bespoke interior design and space curation specializing in residential villas and commercial environments—balancing form, texture, lighting, and timeless comfort.",
    items: [
      "Residential & commercial interior design",
      "Custom finishes, furniture curation & spatial planning",
      "Integrated lighting & architectural detailing",
    ],
    image: "/images/services/02-interior.jpg",
    video: "/videos/01-interior-design.mp4",
  },
  {
    number: "02",
    category: "Renewable Energy",
    title: "Solar Power Systems & Equipment",
    description:
      "Complete solar power solutions and equipment supply designed to deliver reliable, sustainable energy for residential, commercial, and organizational facilities.",
    items: [
      "Solar power system design & installation",
      "Solar panels, inverters & power equipment supply",
      "Clean energy integration for buildings & sites",
    ],
    image: "/images/services/03-solar.jpg",
    video: "/videos/02-solar.mp4",
  },
  {
    number: "03",
    category: "Security & Surveillance",
    title: "CCTV, Access Control & Public Access",
    description:
      "Accomplished security engineering designed to prevent unauthorized access, monitor critical points, and protect people, assets, and facilities.",
    items: [
      "CCTV security & 24/7 critical-point surveillance",
      "Access control & biometric/card entry solutions",
      "Public access management & perimeter monitoring",
    ],
    image: "/images/services/04-security.jpg",
    video: "/videos/03-security.mp4",
  },
  {
    number: "04",
    category: "Intelligent Living",
    title: "Smart Home Security & Automation",
    description:
      "Unified smart home security and automation systems that give homeowners effortless control over lighting, climate, security cameras, and access.",
    items: [
      "Voice & app-controlled smart lighting scenes",
      "Integrated smart home security & monitoring",
      "Automated climate, shading & home control",
    ],
    image: "/images/services/05-smarthome.jpg",
    video: "/videos/04-smart-home.mp4",
  },
  {
    number: "05",
    category: "IT, AV & Supply",
    title: "Networking, AV, Classrooms & Trading",
    description:
      "Cutting-edge IT infrastructure, audio-visual collaboration spaces, technical consulting, and specialized equipment trading across industry sectors.",
    items: [
      "Enterprise networking & IT infrastructure",
      "Audio Visual & interactive display solutions",
      "Conference rooms, classroom solutions & equipment supply",
    ],
    image: "/images/services/06-networking.jpg",
    video: "/videos/05-networking.mp4",
  },
  {
    number: "06",
    category: "Smart Intercom",
    title: "Video Door Phone (VDP)",
    description:
      "High-definition indoor & outdoor Video Door Phone systems enabling two-way audio-video communication, multi-extension floor stations, and one-tap remote gate unlocking.",
    items: [
      "HD outdoor camera stations & sleek indoor touch monitors",
      "Multi-extension intercom across every floor",
      "Mobile app alerts & instant remote door release",
    ],
    image: "/images/services/07-vdp.jpg",
    hideVideo: true,
    tryType: "vdp",
  },
  {
    number: "07",
    category: "Perimeter Access",
    title: "Automated Gates & Barriers",
    description:
      "Motorized sliding villa gates, commercial mall boom barriers, and hydraulic rising car bollards engineered for smooth, reliable vehicle and perimeter access control.",
    items: [
      "Motorized villa sliding & swing gate automation",
      "Commercial boom barrier arms & ANPR plate recognition",
      "Heavy-duty hydraulic rising car stoppers & bollards",
    ],
    image: "/images/services/08-automated-gates.jpg",
    hideVideo: true,
    tryType: "gates",
  },
];

const LEADERSHIP = [
  {
    role: "Chairman",
    title: "Strategic Direction & Governance",
    description:
      "Guiding First Element Builders with decades of cross-sector leadership in civil contracting, enterprise technology, and long-term client partnerships.",
  },
  {
    role: "CEO",
    title: "Executive Operations & Innovation",
    description:
      "Driving intelligent technical solutions, integrated construction, solar systems, and end-to-end delivery across residential, commercial, and government projects.",
  },
];

const HIGHLIGHTS_AR = [
  {
    label: "تراثنا",
    value: "عقود من الخبرة",
    detail:
      "تأسست على عقود من الخبرة العملية في تكنولوجيا المعلومات والمقاولات المدنية وإدارة الأعمال عبر مختلف القطاعات.",
  },
  {
    label: "من نخدم",
    value: "الشركات والحكومة والأفراد",
    detail:
      "تقديم حلول تقنية ذكية ومقاولات واستشارات للشركات والمؤسسات والجهات الحكومية والمساكن الخاصة.",
  },
  {
    label: "وعدنا الأساسي",
    value: "تحكم كامل بأقل جهد",
    detail:
      "أنظمة أمان وأتمتة وبناء وطاقة مصممة خصيصًا لإدارة سهلة وسلسة.",
  },
];

const SERVICES_AR: ServiceItem[] = [
  {
    number: "01",
    category: "العمارة والمساحات",
    title: "التصميم الداخلي",
    description:
      "تصميم داخلي مخصص وتنسيق مساحات للفلل السكنية والبيئات التجارية—بموازنة الشكل والملمس والإضاءة والراحة الخالدة.",
    items: [
      "تصميم داخلي سكني وتجاري",
      "تشطيبات مخصصة واختيار الأثاث وتخطيط المساحات",
      "إضاءة متكاملة وتفاصيل معمارية دقيقة",
    ],
    image: "/images/services/02-interior.jpg",
    video: "/videos/01-interior-design.mp4",
  },
  {
    number: "02",
    category: "الطاقة المتجددة",
    title: "أنظمة ومعدات الطاقة الشمسية",
    description:
      "حلول طاقة شمسية متكاملة وتوريد معدات مصممة لتوفير طاقة موثوقة ومستدامة للمنازل والشركات والمؤسسات.",
    items: [
      "تصميم وتركيب أنظمة الطاقة الشمسية",
      "توريد الألواح الشمسية والمحولات ومعدات الطاقة",
      "دمج الطاقة النظيفة للمباني والمواقع",
    ],
    image: "/images/services/03-solar.jpg",
    video: "/videos/02-solar.mp4",
  },
  {
    number: "03",
    category: "الأمان والمراقبة",
    title: "كاميرات المراقبة والتحكم بالدخول",
    description:
      "هندسة أمنية متكاملة لمنع الدخول غير المصرح به ومراقبة النقاط الحساسة وحماية الأفراد والأصول والمنشآت.",
    items: [
      "كاميرات مراقبة CCTV ومراقبة مستمرة على مدار الساعة",
      "أنظمة التحكم بالدخول بالبصمة والبطاقات",
      "إدارة الدخول العام ومراقبة المحيط",
    ],
    image: "/images/services/04-security.jpg",
    video: "/videos/03-security.mp4",
  },
  {
    number: "04",
    category: "الحياة الذكية",
    title: "أمان وأتمتة المنازل الذكية",
    description:
      "أنظمة أمان وأتمتة موحدة تمنح أصحاب المنازل تحكمًا سلسًا في الإضاءة والمناخ وكاميرات المراقبة والدخول.",
    items: [
      "مشاهد إضاءة ذكية بالتحكم الصوتي وعبر التطبيق",
      "أمان ومراقبة متكاملة للمنزل الذكي",
      "تحكم آلي في التكييف والستائر والمنزل",
    ],
    image: "/images/services/05-smarthome.jpg",
    video: "/videos/04-smart-home.mp4",
  },
  {
    number: "05",
    category: "تكنولوجيا المعلومات والصوتيات",
    title: "الشبكات والصوتيات والقاعات والتجارة",
    description:
      "بنية تحتية متطورة لتكنولوجيا المعلومات، ومساحات عرض سمعية وبصرية، واستشارات فنية، وتوريد معدات متخصصة.",
    items: [
      "شبكات المؤسسات والبنية التحتية لتكنولوجيا المعلومات",
      "حلول العرض التفاعلي والسمعي والبصري",
      "تجهيز قاعات المؤتمرات والفصول الدراسية وتوريد المعدات",
    ],
    image: "/images/services/06-networking.jpg",
    video: "/videos/05-networking.mp4",
  },
  {
    number: "06",
    category: "الإنتركم الذكي",
    title: "الإنتركم المرئي (VDP)",
    description:
      "أنظمة إنتركم مرئي عالية الدقة تتيح التواصل بالصوت والصورة، وربط عدة وحدات داخلية في كل طابق، وفتح البوابة الرئيسية بلمسة واحدة.",
    items: [
      "شاشات لمس داخلية أنيقة وكاميرات خارجية عالية الدقة",
      "ربط عدة وحدات داخلية عبر جميع الطوابق",
      "إشعارات عبر الجوال وفتح الباب عن بُعد فورًا",
    ],
    image: "/images/services/07-vdp.jpg",
    hideVideo: true,
    tryType: "vdp",
  },
  {
    number: "07",
    category: "أتمتة المداخل",
    title: "البوابات الآلية والحواجز",
    description:
      "بوابات فلل منزلقة بمحركات ذكية، وحواجز مداخل المولات، ومصدات سيارات هيدروليكية مصممة لتحكم سلس وآمن في دخول المركبات.",
    items: [
      "أتمتة بوابات الفلل المنزلقة والمفصلية",
      "أذرع حواجز المولات وكاميرات قراءة اللوحات ANPR",
      "مصدات السيارات الهيدروليكية عالية التحمل",
    ],
    image: "/images/services/08-automated-gates.jpg",
    hideVideo: true,
    tryType: "gates",
  },
];

const LEADERSHIP_AR = [
  {
    role: "رئيس مجلس الإدارة",
    title: "التوجيه الاستراتيجي والحوكمة",
    description:
      "قيادة فيرست إليمنت بيلدرز بعقود من الخبرة عبر القطاعات في المقاولات المدنية وتكنولوجيا المؤسسات والشراكات طويلة الأمد.",
  },
  {
    role: "الرئيس التنفيذي",
    title: "العمليات التنفيذية والابتكار",
    description:
      "قيادة الحلول التقنية الذكية والبناء المتكامل وأنظمة الطاقة الشمسية والتنفيذ الشامل للمشاريع السكنية والتجارية والحكومية.",
  },
];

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

const WHATSAPP_URL = `https://wa.me/201022667664?text=${encodeURIComponent(
  "كنت حابب أتواصل معاكم"
)}`;

export default function AboutSection({
  showBackToResidence = false,
}: {
  showBackToResidence?: boolean;
}) {
  const { isAr } = useLanguage();
  const highlights = isAr ? HIGHLIGHTS_AR : HIGHLIGHTS;
  const servicesList = isAr ? SERVICES_AR : SERVICES;
  const leadershipList = isAr ? LEADERSHIP_AR : LEADERSHIP;

  return (
    <section
      id="about-section"
      className="relative z-50 bg-[#181512] text-[#D7C9B4] border-t border-[#D7C9B4]/12 overflow-x-clip selection:bg-[#B6935B]/30 selection:text-[#EFE6D8]"
    >
      {/* Subtle warm walnut/brass ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(182,147,91,0.16), transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 py-24 sm:py-28 space-y-24">
        {/* Hero / Company Intro */}
        <ScrollFadeBlock backdropText="FIRST ELEMENT BUILDERS" className="space-y-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#B6935B]" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr
                ? "فيرست إليمنت بيلدرز · تجارة ومقاولات"
                : "First Element Builders · Trading & Contracting"}
            </p>
          </div>

          <h2 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-[#E6DAC7]">
            {isAr ? (
              <>
                نقدّم{" "}
                <span className="font-semibold text-[#F4ECE0]">الاحترافية</span>{" "}
                في{" "}
                <span className="italic font-normal text-[#B6935B]">مكانها الصحيح.</span>
              </>
            ) : (
              <>
                Delivering{" "}
                <span className="font-semibold text-[#F4ECE0]">Professionality</span>{" "}
                to Its{" "}
                <span className="italic font-normal text-[#B6935B]">Right Place.</span>
              </>
            )}
          </h2>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#D7C9B4]/80 font-light">
            {isAr
              ? "فيرست إليمنت بيلدرز شركة رائدة ومبتكرة في مجال التكنولوجيا والمقاولات، تقدم للشركات والمؤسسات والجهات الحكومية أحدث الحلول التقنية الذكية والخدمات الاستشارية والمقاولات المدنية والتصميم الداخلي وأنظمة الطاقة الشمسية والأمن المؤسسي."
              : "First Element Builders is a highly innovative technology and contracting provider offering businesses, organizations, and government entities cutting-edge intelligent technical solutions, consulting services, civil contracting, interior design, solar power systems, and enterprise security."}
          </p>

          {/* Heritage & Experience Highlights */}
          <div className="grid gap-4 md:grid-cols-3 pt-2">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-6 backdrop-blur-sm space-y-2"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B6935B]">
                  {item.label}
                </p>
                <h3 className="text-xl font-medium text-[#EFE6D8]">{item.value}</h3>
                <p className="text-sm leading-relaxed text-[#D7C9B4]/75 font-light">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* When We Started / Background */}
        <ScrollFadeBlock className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-7 sm:p-8 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B6935B]">
              {isAr ? "أساسنا وخبرتنا" : "Our Foundation & Experience"}
            </p>
            <h3 className="text-2xl sm:text-3xl font-light text-[#EFE6D8]">
              {isAr ? "عقود من الإتقان المشترك" : "Decades of Combined Mastery"}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/80 font-light">
              {isAr ? (
                <>
                  يمتلك فريقنا مهارات متطورة اكتسبها على مدار{" "}
                  <span className="text-[#F4ECE0] font-normal">عقود من الخبرة</span>{" "}
                  ليس فقط في تكنولوجيا المعلومات والمقاولات، بل أيضًا في إدارة الأعمال عبر
                  مجموعة واسعة من القطاعات الصناعية.
                </>
              ) : (
                <>
                  Our team is equipped with a highly developed skillset acquired over{" "}
                  <span className="text-[#F4ECE0] font-normal">decades of experience</span>{" "}
                  not only in IT and Contracting, but also in business processes across a
                  wide range of industry sectors.
                </>
              )}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/80 font-light">
              {isAr
                ? "من البناء المدني المتكامل والتصميم الداخلي المعماري إلى المراقبة الأمنية عالية الدقة والأتمتة الذكية وتوريد الطاقة الشمسية، نجمع بين الهندسة الفيزيائية والتقنية الذكية تحت سقف واحد."
                : "From ground-up civil construction and architectural interior design to high-security surveillance, smart automation, and solar energy supply, we bridge physical engineering with intelligent technology under one roof."}
            </p>
          </div>

          <div className="rounded-2xl border border-[#B6935B]/35 bg-gradient-to-br from-[#2B231C] via-[#221D19] to-[#1A1613] p-7 sm:p-8 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B6935B]">
              {isAr ? "نطاق متكامل" : "End-to-End Scope"}
            </p>
            <h3 className="text-2xl sm:text-3xl font-light text-[#EFE6D8]">
              {isAr ? "ماذا نقدم بالضبط" : "What We Do Exactly"}
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#D7C9B4]/85 font-light">
              {(isAr
                ? [
                    "المقاولات المدنية والبناء والتجديد الإنشائي",
                    "التصميم الداخلي السكني والتجاري",
                    "أنظمة الطاقة الشمسية وتوريد معداتها",
                    "كاميرات المراقبة والتحكم بالدخول",
                    "أمان المنزل الذكي والإضاءة والأتمتة",
                    "الشبكات والصوتيات وشاشات المؤتمرات والفصول والتجارة",
                  ]
                : [
                    "Civil contracting, construction & structural renovation",
                    "Residential & commercial interior designing",
                    "Solar power systems & solar equipment supply",
                    "CCTV surveillance, access control & public access",
                    "Smart home security, lighting & automation",
                    "Networking, AV, conference/classroom displays & trading",
                  ]
              ).map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollFadeBlock>

        {/* Detailed Services (sticky scroll-pinned until all 6 slides finish) */}
        <div id="services-section" className="relative scroll-mt-20">
          <ServicesCoverflow services={servicesList} />
        </div>

        {/* Why Us: Mission & Vision */}
        <ScrollFadeBlock backdropText="MISSION & VISION" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "لماذا نحن؟" : "Why Us?"}
            </p>
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "الرسالة والرؤية" : "Mission & Vision"}
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#B6935B]/40 bg-gradient-to-br from-[#2B231C] via-[#221D19] to-[#1A1613] p-7 sm:p-8 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B6935B]">
                {isAr ? "رسالتنا" : "Our Mission"}
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#E6DAC7] font-light">
                {isAr
                  ? "تقديم أفضل خدمات الأمان والحلول المصممة خصيصًا—لمساعدة عملائنا على امتلاك تحكم إداري كامل بأقل جهد ممكن."
                  : "To offer the best security services and uniquely designed solutions—helping our clients to have full managing control with the lowest effort."}
              </p>
            </div>

            <div className="rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-7 sm:p-8 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B6935B]">
                {isAr ? "رؤيتنا" : "Our Vision"}
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#E6DAC7] font-light">
                {isAr
                  ? "أن نكون الأفضل من خلال علاقات استراتيجية طويلة الأمد مع عملائنا، وتوظيف معرفتنا الصناعية وتقنياتنا لتقديم أفضل الحلول لهم."
                  : "To be the best through long-term strategic relationships with our clients and utilizing our industry knowledge and technology to deliver the best solutions to our clients."}
              </p>
            </div>
          </div>
        </ScrollFadeBlock>

        {/* Top Management */}
        <ScrollFadeBlock backdropText="LEADERSHIP" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              {isAr ? "القيادة" : "Leadership"}
            </p>
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              {isAr ? "الإدارة العليا" : "Top Management"}
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {leadershipList.map((leader, index) => (
              <div
                key={leader.role}
                className="flex items-start gap-5 rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-6 sm:p-7"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#B6935B]/60 bg-[#B6935B]/15 text-xs font-semibold uppercase tracking-widest text-[#B6935B]">
                  {index === 0 ? "CH" : "CEO"}
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B6935B]">
                    {leader.role}
                  </p>
                  <h4 className="text-lg font-medium text-[#EFE6D8]">
                    {leader.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#D7C9B4]/75 font-light">
                    {leader.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollFadeBlock>

        {/* Contact / Where to Find Us */}
        <ScrollFadeBlock
          id="contact"
          className="rounded-3xl border border-[#B6935B]/40 bg-gradient-to-br from-[#27211B] to-[#1A1613] p-8 sm:p-10 space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
                {isAr ? "أين تجدنا" : "Where to Find Us"}
              </p>
              <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
                {isAr ? "تواصل مع فيرست إليمنت بيلدرز" : "Contact First Element Builders"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#B6935B] bg-[#D7C9B4] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#181512] hover:bg-[#EFE6D8] transition"
              >
                {isAr ? "راسلنا على واتساب" : "WhatsApp Us"}
              </a>
              {showBackToResidence && (
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-full border border-[#D7C9B4]/30 bg-[#181512]/60 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#D7C9B4] hover:border-[#B6935B] hover:text-[#EFE6D8] transition"
                >
                  {isAr ? "استكشف مقر FIRST-EB" : "Explore FIRST-EB Residence"}
                </Link>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 pt-2 border-t border-[#D7C9B4]/12">
            <a
              href="tel:+201113846111"
              className="rounded-xl border border-[#D7C9B4]/12 bg-[#181512]/65 p-5 hover:border-[#B6935B]/60 transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D7C9B4]/55">
                {isAr ? "الهاتف" : "Phone"}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8]" dir="ltr">
                +20-1113846111
              </p>
            </a>

            <a
              href="mailto:info@khafagy-trading.com"
              className="rounded-xl border border-[#D7C9B4]/12 bg-[#181512]/65 p-5 hover:border-[#B6935B]/60 transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D7C9B4]/55">
                {isAr ? "البريد الإلكتروني" : "E-mail"}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8] break-all" dir="ltr">
                info@khafagy-trading.com
              </p>
            </a>

            <a
              href="https://www.khafagy-trading.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#D7C9B4]/12 bg-[#181512]/65 p-5 hover:border-[#B6935B]/60 transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D7C9B4]/55">
                {isAr ? "الموقع الإلكتروني" : "Website"}
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8]" dir="ltr">
                www.khafagy-trading.com
              </p>
            </a>
          </div>
        </ScrollFadeBlock>
      </div>
    </section>
  );
}
