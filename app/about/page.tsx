"use client";

import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f6f2ea] text-[#1a1815]">
      <Navbar />
      <div className="pt-10">
        <AboutSection showBackToResidence />
      </div>
    </div>
  );
}
