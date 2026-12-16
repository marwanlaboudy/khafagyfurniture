"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useLanguage } from "@/context/LanguageContext";

const WHATSAPP_NUMBER = "201022667664";
const WHATSAPP_MESSAGE = "كنت حابب أتواصل معاكم";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export default function ContactPage() {
  const { isAr } = useLanguage();

  useEffect(() => {
    window.location.href = WHATSAPP_URL;
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#f6f2ea] flex flex-col items-center justify-center px-6">
      <Navbar />

      <div className="max-w-md w-full rounded-3xl border border-[#DF9926]/40 bg-white/[0.03] backdrop-blur-xl p-8 text-center space-y-5 shadow-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#DF9926]">
          {isAr ? "FIRST-EB · فيرست إليمنت بيلدرز" : "FIRST-EB · First Element Builders"}
        </p>
        <h1 className="text-2xl sm:text-3xl font-light text-white">
          {isAr ? "جاري التحويل إلى واتساب" : "Redirecting to WhatsApp"}
        </h1>
        <p className="text-sm text-[#f6f2ea]/75 font-light leading-relaxed">
          {isAr
            ? "إذا لم يفتح واتساب تلقائيًا، اضغط على الزر أدناه لمراسلتنا مباشرة."
            : "If WhatsApp does not open automatically, click the button below to message us directly."}
        </p>

        <div className="pt-2 flex flex-col gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#DF9926] bg-[#DF9926] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black hover:bg-[#e8aa42] transition"
          >
            {isAr
              ? "افتح واتساب (+20 102 266 7664)"
              : "Open WhatsApp (+20 102 266 7664)"}
          </a>
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-white/75 hover:bg-white/10 transition"
          >
            {isAr ? "العودة إلى عن الشركة" : "Back to About"}
          </Link>
        </div>
      </div>
    </div>
  );
}
