"use client";

import Link from "next/link";
import { motion } from "framer-motion";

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

const SERVICES = [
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

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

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
      className="relative z-50 bg-[#f6f2ea] text-[#1a1815] border-t border-[#1a1815]/10 selection:bg-[#DF9926]/25 selection:text-[#1a1815]"
    >
      {/* Subtle warm gold ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-55"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(223,153,38,0.16), transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10 py-24 sm:py-28 space-y-24">
        {/* Hero / Company Intro */}
        <motion.div {...fadeUp} className="space-y-8">
          <div className="flex items-center gap-3">
            <span className="h-px w-9 bg-[#B87A14]" />
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B87A14]">
              Khafagy-Trading · Trading &amp; Contracting
            </p>
          </div>

          <h2 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] text-[#1a1815]">
            Delivering{" "}
            <span className="font-semibold text-[#0D0D0D]">Professionality</span>{" "}
            to Its{" "}
            <span className="italic font-normal text-[#B87A14]">Right Place.</span>
          </h2>

          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-[#1a1815]/80 font-light">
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
                className="rounded-2xl border border-[#1a1815]/10 bg-white/75 p-6 backdrop-blur-sm shadow-sm space-y-2"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B87A14]">
                  {item.label}
                </p>
                <h3 className="text-xl font-medium text-[#1a1815]">{item.value}</h3>
                <p className="text-sm leading-relaxed text-[#1a1815]/75 font-light">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* When We Started / Background */}
        <motion.div {...fadeUp} className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#1a1815]/10 bg-white/75 p-7 sm:p-8 shadow-sm space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B87A14]">
              Our Foundation &amp; Experience
            </p>
            <h3 className="text-2xl sm:text-3xl font-light text-[#1a1815]">
              Decades of Combined Mastery
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[#1a1815]/80 font-light">
              Our team is equipped with a highly developed skillset acquired over{" "}
              <span className="text-[#0D0D0D] font-medium">decades of experience</span>{" "}
              not only in IT and Contracting, but also in business processes across a
              wide range of industry sectors.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#1a1815]/80 font-light">
              From ground-up civil construction and architectural interior design to
              high-security surveillance, smart automation, and solar energy supply, we
              bridge physical engineering with intelligent technology under one roof.
            </p>
          </div>

          <div className="rounded-2xl border border-[#DF9926]/40 bg-gradient-to-br from-[#DF9926]/12 via-white/80 to-white/60 p-7 sm:p-8 shadow-sm space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B87A14]">
              End-to-End Scope
            </p>
            <h3 className="text-2xl sm:text-3xl font-light text-[#1a1815]">
              What We Do Exactly
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#1a1815]/85 font-light">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87A14]" />
                <span>Civil contracting, construction &amp; structural renovation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87A14]" />
                <span>Residential &amp; commercial interior designing</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87A14]" />
                <span>Solar power systems &amp; solar equipment supply</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87A14]" />
                <span>CCTV surveillance, access control &amp; public access</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87A14]" />
                <span>Smart home security, lighting &amp; automation</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87A14]" />
                <span>Networking, AV, conference/classroom displays &amp; trading</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Detailed Services */}
        <motion.div {...fadeUp} className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1a1815]/12 pb-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B87A14]">
                Full Capabilities
              </p>
              <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#1a1815]">
                Our Services in Detail
              </h3>
            </div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#1a1815]/55">
              Construction · Solar · Security · IT · Trading
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="group flex flex-col justify-between rounded-2xl border border-[#1a1815]/10 bg-white/75 p-6 sm:p-7 shadow-sm transition hover:border-[#DF9926]/65 hover:bg-white space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.25em] text-[#B87A14]">
                      {service.number}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#1a1815]/45">
                      {service.category}
                    </span>
                  </div>
                  <h4 className="text-lg font-medium text-[#1a1815] group-hover:text-[#B87A14] transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#1a1815]/75 font-light">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-1.5 border-t border-[#1a1815]/10 pt-4 text-xs text-[#1a1815]/75">
                  {service.items.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B87A14]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Why Us: Mission & Vision */}
        <motion.div {...fadeUp} className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B87A14]">
              Why Us?
            </p>
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#1a1815]">
              Mission &amp; Vision
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#DF9926]/45 bg-gradient-to-br from-[#DF9926]/14 via-white/80 to-white/60 p-7 sm:p-8 shadow-sm space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B87A14]">
                Our Mission
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#1a1815] font-light">
                To offer the best security services and uniquely designed solutions—helping
                our clients to have full managing control with the lowest effort.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1a1815]/10 bg-white/75 p-7 sm:p-8 shadow-sm space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B87A14]">
                Our Vision
              </p>
              <p className="text-base sm:text-lg leading-relaxed text-[#1a1815] font-light">
                To be the best through long-term strategic relationships with our
                clients and utilizing our industry knowledge and technology to deliver
                the best solutions to our clients.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Top Management */}
        <motion.div {...fadeUp} className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B87A14]">
              Leadership
            </p>
            <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#1a1815]">
              Top Management
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {LEADERSHIP.map((leader) => (
              <div
                key={leader.role}
                className="flex items-start gap-5 rounded-2xl border border-[#1a1815]/10 bg-white/75 p-6 sm:p-7 shadow-sm"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#B87A14]/50 bg-[#DF9926]/15 text-xs font-semibold uppercase tracking-widest text-[#B87A14]">
                  {leader.role === "Chairman" ? "CH" : "CEO"}
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B87A14]">
                    {leader.role}
                  </p>
                  <h4 className="text-lg font-medium text-[#1a1815]">
                    {leader.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#1a1815]/75 font-light">
                    {leader.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact / Where to Find Us */}
        <motion.div
          id="contact"
          {...fadeUp}
          className="rounded-3xl border border-[#DF9926]/45 bg-gradient-to-br from-[#EFE8D8] to-[#FAF7F0] p-8 sm:p-10 shadow-sm space-y-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B87A14]">
                Where to Find Us
              </p>
              <h3 className="text-3xl sm:text-4xl font-light tracking-tight text-[#1a1815]">
                Contact Khafagy-Trading
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#DF9926] bg-[#DF9926] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-black hover:bg-[#e8aa42] transition"
              >
                WhatsApp Us
              </a>
              {showBackToResidence && (
                <Link
                  href="/"
                  className="inline-flex items-center justify-center rounded-full border border-[#1a1815]/25 bg-white/70 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#1a1815] hover:border-[#B87A14] hover:text-[#B87A14] transition"
                >
                  Explore KTC Residence
                </Link>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 pt-2 border-t border-[#1a1815]/10">
            <a
              href="tel:+201113846111"
              className="rounded-xl border border-[#1a1815]/10 bg-white/75 p-5 hover:border-[#DF9926] transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#1a1815]/55">
                Phone
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1a1815]">
                +20-1113846111
              </p>
            </a>

            <a
              href="mailto:info@khafagy-trading.com"
              className="rounded-xl border border-[#1a1815]/10 bg-white/75 p-5 hover:border-[#DF9926] transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#1a1815]/55">
                E-mail
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1a1815] break-all">
                info@khafagy-trading.com
              </p>
            </a>

            <a
              href="https://www.khafagy-trading.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-[#1a1815]/10 bg-white/75 p-5 hover:border-[#DF9926] transition space-y-1"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#1a1815]/55">
                Website
              </p>
              <p className="text-sm sm:text-base font-medium text-[#1a1815]">
                www.khafagy-trading.com
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
