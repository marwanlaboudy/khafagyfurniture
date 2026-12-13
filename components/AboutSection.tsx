"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import ServicesCoverflow, { type ServiceItem } from "@/components/ServicesCoverflow";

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
    category: "Construction & Interiors",
    title: "Civil Contracting & Construction",
    description:
      "Full-scope civil contracting, structural construction, site execution, and renovation works delivered to exact engineering standards for both residential and commercial developments.",
    items: [
      "Turnkey residential & commercial civil contracting",
      "Structural construction & building renovation",
      "End-to-end project execution & technical supervision",
    ],
    image: "/images/services/01-construction.jpg",
  },
  {
    number: "02",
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
  },
  {
    number: "03",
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
  },
  {
    number: "04",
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
  },
  {
    number: "05",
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
  },
  {
    number: "06",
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
  },
];

const LEADERSHIP = [
  {
    role: "Chairman",
    title: "Strategic Direction & Governance",
    description:
      "Guiding Khafagy-Trading with decades of cross-sector leadership in civil contracting, enterprise technology, and long-term client partnerships.",
  },
  {
    role: "CEO",
    title: "Executive Operations & Innovation",
    description:
      "Driving intelligent technical solutions, integrated construction, solar systems, and end-to-end delivery across residential, commercial, and government projects.",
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
        <ScrollFadeBlock backdropText="KHAFAGY TRADING" className="space-y-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#B6935B]" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              Khafagy-Trading · Trading &amp; Contracting
            </p>
          </div>

          <h2 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-[#E6DAC7]">
            Delivering{" "}
            <span className="font-semibold text-[#F4ECE0]">Professionality</span>{" "}
            to Its{" "}
            <span className="italic font-normal text-[#B6935B]">Right Place.</span>
          </h2>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#D7C9B4]/80 font-light">
            Khafagy-Trading is a highly innovative technology and contracting provider
            offering businesses, organizations, and government entities cutting-edge
            intelligent technical solutions, consulting services, civil contracting,
            interior design, solar power systems, and enterprise security.
          </p>

          {/* Heritage & Experience Highlights */}
          <div className="grid gap-4 md:grid-cols-3 pt-2">
            {HIGHLIGHTS.map((item) => (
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
              Our Foundation &amp; Experience
            </p>
            <h3 className="text-2xl sm:text-3xl font-light text-[#EFE6D8]">
              Decades of Combined Mastery
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/80 font-light">
              Our team is equipped with a highly developed skillset acquired over{" "}
              <span className="text-[#F4ECE0] font-normal">decades of experience</span>{" "}
              not only in IT and Contracting, but also in business processes across a
              wide range of industry sectors.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#D7C9B4]/80 font-light">
              From ground-up civil construction and architectural interior design to
              high-security surveillance, smart automation, and solar energy supply, we
              bridge physical engineering with intelligent technology under one roof.
            </p>
          </div>

          <div className="rounded-2xl border border-[#B6935B]/35 bg-gradient-to-br from-[#2B231C] via-[#221D19] to-[#1A1613] p-7 sm:p-8 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B6935B]">
              End-to-End Scope
            </p>
            <h3 className="text-2xl sm:text-3xl font-light text-[#EFE6D8]">
              What We Do Exactly
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#D7C9B4]/85 font-light">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                <span>Civil contracting, construction &amp; structural renovation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                <span>Residential &amp; commercial interior designing</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                <span>Solar power systems &amp; solar equipment supply</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                <span>CCTV surveillance, access control &amp; public access</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                <span>Smart home security, lighting &amp; automation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B6935B]" />
                <span>Networking, AV, conference/classroom displays &amp; trading</span>
              </li>
            </ul>
          </div>
        </ScrollFadeBlock>

        {/* Detailed Services (sticky scroll-pinned until all 6 slides finish) */}
        <div className="relative">
          <ServicesCoverflow services={SERVICES} />
        </div>

        {/* Why Us: Mission & Vision */}
        <ScrollFadeBlock backdropText="MISSION & VISION" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              Why Us?
            </p>
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              Mission &amp; Vision
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#B6935B]/40 bg-gradient-to-br from-[#2B231C] via-[#221D19] to-[#1A1613] p-7 sm:p-8 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B6935B]">
                Our Mission
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#E6DAC7] font-light">
                To offer the best security services and uniquely designed solutions—helping
                our clients to have full managing control with the lowest effort.
              </p>
            </div>

            <div className="rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-7 sm:p-8 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B6935B]">
                Our Vision
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#E6DAC7] font-light">
                To be the best through long-term strategic relationships with our
                clients and utilizing our industry knowledge and technology to deliver
                the best solutions to our clients.
              </p>
            </div>
          </div>
        </ScrollFadeBlock>

        {/* Top Management */}
        <ScrollFadeBlock backdropText="LEADERSHIP" className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B6935B]">
              Leadership
            </p>
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
              Top Management
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {LEADERSHIP.map((leader) => (
              <div
                key={leader.role}
                className="flex items-start gap-5 rounded-2xl border border-[#D7C9B4]/12 bg-[#221D19] p-6 sm:p-7"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#B6935B]/60 bg-[#B6935B]/15 text-xs font-semibold uppercase tracking-widest text-[#B6935B]">
                  {leader.role === "Chairman" ? "CH" : "CEO"}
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
                Where to Find Us
              </p>
              <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#EFE6D8]">
                Contact Khafagy-Trading
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#B6935B] bg-[#D7C9B4] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#181512] hover:bg-[#EFE6D8] transition"
              >
                WhatsApp Us
              </a>
              {showBackToResidence && (
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-full border border-[#D7C9B4]/30 bg-[#181512]/60 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#D7C9B4] hover:border-[#B6935B] hover:text-[#EFE6D8] transition"
                >
                  Explore KTC Residence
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
                Phone
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8]">
                +20-1113846111
              </p>
            </a>

            <a
              href="mailto:info@khafagy-trading.com"
              className="rounded-xl border border-[#D7C9B4]/12 bg-[#181512]/65 p-5 hover:border-[#B6935B]/60 transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#D7C9B4]/55">
                E-mail
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8] break-all">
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
                Website
              </p>
              <p className="text-sm sm:text-base font-medium text-[#EFE6D8]">
                www.khafagy-trading.com
              </p>
            </a>
          </div>
        </ScrollFadeBlock>
      </div>
    </section>
  );
}
