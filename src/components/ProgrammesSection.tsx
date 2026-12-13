"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  Users,
  ClipboardCheck,
  X,
  CheckCircle2,
} from "lucide-react";
import {
  programmes,
  programmeFilters,
  type Programme,
  type ProgrammeStage,
} from "@/data/programmes";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ProgrammesSectionProps {
  onSelectForEnquiry: (programmeTitle: string) => void;
}

export function ProgrammesSection({
  onSelectForEnquiry,
}: ProgrammesSectionProps) {
  const { t, pick } = useLanguage();
  const [activeStage, setActiveStage] = useState<ProgrammeStage>("all");
  const [selectedProgramme, setSelectedProgramme] = useState<Programme | null>(
    null
  );

  const filtered =
    activeStage === "all"
      ? programmes
      : programmes.filter((p) => p.stage === activeStage);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProgramme(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleEnquire = (prog: Programme) => {
    setSelectedProgramme(null);
    onSelectForEnquiry(pick(prog.title));
  };

  return (
    <section
      id="programmes"
      className="border-t border-[#E5DFD3] bg-[#F3EFE7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.programmes.eyebrow}
            title={t.programmes.title}
            subtitle={t.programmes.subtitle}
          />
        </Reveal>

        {/* Stage Filter Tabs */}
        <div
          role="tablist"
          aria-label={t.programmes.eyebrow}
          className="mt-10 flex flex-wrap gap-2 border-b border-[#DED6C7] pb-5"
        >
          {programmeFilters.map((filter) => {
            const active = activeStage === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveStage(filter.id)}
                className={`px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                  active
                    ? "border border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF8F4]"
                    : "border border-[#D8D0C1] bg-white text-[#2A3747] hover:border-[#B38B4D] hover:text-[#0D1B2A]"
                }`}
              >
                {pick(filter.label)}
              </button>
            );
          })}
        </div>

        {/* Programme Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prog, index) => (
            <Reveal key={prog.id} delayMs={index * 60}>
              <article className="group flex h-full flex-col border border-[#E5DFD3] bg-white transition-all duration-300 hover:border-[#B38B4D] hover:shadow-[0_18px_40px_-24px_rgba(13,27,42,0.2)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECE6DA]">
                  <Image
                    src={prog.image}
                    alt={pick(prog.imageAlt)}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 start-3 border border-[#FAF8F4]/30 bg-[#0D1B2A]/90 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C9A66B]">
                    {prog.code} • {pick(prog.gradeRange)}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold leading-snug text-[#0D1B2A]">
                    {pick(prog.title)}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5A6573]">
                    {pick(prog.summary)}
                  </p>

                  {/* Key Metadata */}
                  <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#ECE6DA] py-3.5 text-xs text-[#2A3747]">
                    <div className="flex items-center gap-2">
                      <Clock
                        className="h-3.5 w-3.5 shrink-0 text-[#B38B4D]"
                        aria-hidden="true"
                      />
                      <span>{pick(prog.weeklyHours)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users
                        className="h-3.5 w-3.5 shrink-0 text-[#B38B4D]"
                        aria-hidden="true"
                      />
                      <span>{pick(prog.classSize)}</span>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProgramme(prog)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#0D1B2A] transition-colors hover:text-[#B38B4D] cursor-pointer"
                    >
                      <span>{t.programmes.viewDetails}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#B38B4D] rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleEnquire(prog)}
                      className="border border-[#0D1B2A]/20 px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#0D1B2A] transition-colors hover:border-[#0D1B2A] hover:bg-[#0D1B2A] hover:text-[#FAF8F4] cursor-pointer"
                    >
                      {t.schedules.reserveSeat}
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Programme Detail Modal */}
      {selectedProgramme ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="programme-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1B2A]/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProgramme(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#E5DFD3] bg-[#FAF8F4] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/7] w-full overflow-hidden bg-[#ECE6DA]">
              <Image
                src={selectedProgramme.image}
                alt={pick(selectedProgramme.imageAlt)}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProgramme(null)}
                aria-label={t.programmes.modal.close}
                className="absolute top-4 end-4 inline-flex h-9 w-9 items-center justify-center bg-[#0D1B2A]/90 text-[#FAF8F4] transition-colors hover:bg-[#B38B4D] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B38B4D]">
                {selectedProgramme.code} • {pick(selectedProgramme.gradeRange)}
              </p>
              <h3
                id="programme-modal-title"
                className="mt-2 font-display text-3xl font-semibold text-[#0D1B2A]"
              >
                {pick(selectedProgramme.title)}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#5A6573] sm:text-base">
                {pick(selectedProgramme.description)}
              </p>

              {/* Specs */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-y border-[#E5DFD3] py-4 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider uppercase text-[#5A6573]">
                    {t.programmes.modal.weeklyHours}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#0D1B2A]">
                    <Clock className="h-3.5 w-3.5 text-[#B38B4D]" aria-hidden="true" />
                    {pick(selectedProgramme.weeklyHours)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider uppercase text-[#5A6573]">
                    {t.programmes.modal.classSize}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#0D1B2A]">
                    <Users className="h-3.5 w-3.5 text-[#B38B4D]" aria-hidden="true" />
                    {pick(selectedProgramme.classSize)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider uppercase text-[#5A6573]">
                    {t.programmes.modal.assessment}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#0D1B2A]">
                    <ClipboardCheck
                      className="h-3.5 w-3.5 text-[#B38B4D]"
                      aria-hidden="true"
                    />
                    {pick(selectedProgramme.assessmentCadence)}
                  </p>
                </div>
              </div>

              {/* Subjects Included */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0D1B2A]">
                  {t.programmes.modal.subjectsIncluded}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProgramme.subjectsIncluded.map((subj, idx) => (
                    <span
                      key={idx}
                      className="border border-[#D8D0C1] bg-white px-3 py-1 text-xs font-medium text-[#0D1B2A]"
                    >
                      {pick(subj)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#0D1B2A]">
                  {t.programmes.modal.learningOutcomes}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProgramme.outcomes.map((outcome, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#2A3747]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B38B4D]"
                        aria-hidden="true"
                      />
                      <span>{pick(outcome)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#E5DFD3] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProgramme(null)}
                  className="h-11 border border-[#D8D0C1] bg-white px-5 text-xs font-semibold tracking-wider uppercase text-[#2A3747] transition-colors hover:border-[#0D1B2A] cursor-pointer"
                >
                  {t.programmes.modal.close}
                </button>
                <button
                  type="button"
                  onClick={() => handleEnquire(selectedProgramme)}
                  className="inline-flex h-11 items-center gap-2 bg-[#0D1B2A] px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors hover:bg-[#172A40] cursor-pointer"
                >
                  <span>{t.programmes.modal.applyNow}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#C9A66B] rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
