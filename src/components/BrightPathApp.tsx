"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProgrammesSection } from "@/components/ProgrammesSection";
import { SubjectsSection } from "@/components/SubjectsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { MethodologySection } from "@/components/MethodologySection";
import { FacultySection } from "@/components/FacultySection";
import { StudentSuccessSection } from "@/components/StudentSuccessSection";
import { CampusGallerySection } from "@/components/CampusGallerySection";
import { SchedulesSection } from "@/components/SchedulesSection";
import { FaqSection } from "@/components/FaqSection";
import { AdmissionSection } from "@/components/AdmissionSection";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Footer } from "@/components/Footer";

export function BrightPathApp() {
  const [selectedProgramme, setSelectedProgramme] = useState<string>("");

  const handleSelectForEnquiry = (title: string) => {
    setSelectedProgramme(title);
    const el = document.getElementById("admission");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1A2430]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProgrammesSection onSelectForEnquiry={handleSelectForEnquiry} />
        <SubjectsSection onSelectForEnquiry={handleSelectForEnquiry} />
        <WhyChooseSection />
        <MethodologySection />
        <FacultySection />
        <StudentSuccessSection />
        <CampusGallerySection />
        <SchedulesSection onSelectForEnquiry={handleSelectForEnquiry} />
        <FaqSection />
        <AdmissionSection preselectedProgramme={selectedProgramme} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
