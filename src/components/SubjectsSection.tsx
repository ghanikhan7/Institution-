"use client";

import React, { useState } from "react";
import { ArrowUpRight, BookOpen } from "lucide-react";
import {
  subjectCategories,
  subjectCourses,
  type SubjectCategory,
} from "@/data/subjects";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SubjectsSectionProps {
  onSelectForEnquiry: (subjectTitle: string) => void;
}

export function SubjectsSection({ onSelectForEnquiry }: SubjectsSectionProps) {
  const { t, pick } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<SubjectCategory>("all");

  const filtered =
    activeCategory === "all"
      ? subjectCourses
      : subjectCourses.filter((s) => s.category === activeCategory);

  return (
    <section
      id="subjects"
      className="border-t border-[#E5DFD3] bg-[#FAF8F4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={t.subjects.eyebrow}
              title={t.subjects.title}
              subtitle={t.subjects.subtitle}
            />
          </Reveal>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label={t.subjects.eyebrow}
            className="flex flex-wrap gap-2"
          >
            {subjectCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                    active
                      ? "border border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF8F4]"
                      : "border border-[#D8D0C1] bg-white text-[#2A3747] hover:border-[#B38B4D]"
                  }`}
                >
                  {pick(cat.label)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Subjects Architectural Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((subject, idx) => (
            <Reveal key={subject.id} delayMs={idx * 45}>
              <article className="group flex h-full flex-col border border-[#E5DFD3] bg-white p-7 transition-all duration-300 hover:border-[#B38B4D]">
                <div className="flex items-center justify-between border-b border-[#ECE6DA] pb-4">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#B38B4D]">
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {subject.code}
                  </span>
                  <span className="text-xs font-medium text-[#5A6573]">
                    {pick(subject.levels)}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold text-[#0D1B2A]">
                  {pick(subject.name)}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5A6573]">
                  {pick(subject.summary)}
                </p>

                <div className="mt-5 border-t border-[#ECE6DA] pt-4">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5A6573]">
                    {t.subjects.keyTopics}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {subject.keyTopics.map((topic, i) => (
                      <span
                        key={i}
                        className="bg-[#F3EFE7] px-2.5 py-1 text-xs font-medium text-[#2A3747]"
                      >
                        {pick(topic)}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#ECE6DA] pt-4">
                  <span className="text-xs text-[#5A6573]">
                    {pick(subject.format)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectForEnquiry(pick(subject.name))}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold tracking-wider uppercase text-[#0D1B2A] transition-colors hover:text-[#B38B4D] cursor-pointer"
                  >
                    <span>{t.subjects.enquireSubject}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#B38B4D] rtl:-scale-x-100"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
