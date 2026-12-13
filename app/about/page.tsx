"use client";

import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#181512] text-[#D7C9B4]">
      <Navbar />
      <div className="pt-10">
        <AboutSection showBackToResidence />
      </div>
    </div>
  );
}
