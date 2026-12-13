"use client";

import React from "react";
import { Info, Quote } from "lucide-react";
import { illustrativeMetrics, studentStories } from "@/data/academy";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function StudentSuccessSection() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="success"
      className="border-t border-[#E5DFD3] bg-[#FAF8F4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={t.success.eyebrow}
              title={t.success.title}
              subtitle={t.success.subtitle}
            />
          </Reveal>

          {/* Clear Illustrative Demo Label */}
          <div className="inline-flex items-center gap-2 self-start border border-[#B38B4D]/40 bg-[#F5EFE2] px-3.5 py-2 text-xs font-semibold text-[#7A5C2E] lg:self-end">
            <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.success.demoBadge}</span>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-12 grid grid-cols-1 border border-[#E5DFD3] bg-white sm:grid-cols-2 lg:grid-cols-4">
          {illustrativeMetrics.map((metric, idx) => (
            <Reveal
              key={metric.id}
              delayMs={idx * 50}
              className="border-b border-[#E5DFD3] p-7 last:border-b-0 sm:border-e sm:last:border-e-0 lg:border-b-0"
            >
              <p className="font-display text-4xl font-semibold text-[#0D1B2A]">
                {pick(metric.value)}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#2A3747]">
                {pick(metric.label)}
              </p>
              <p className="mt-1 text-xs text-[#5A6573]">{pick(metric.note)}</p>
            </Reveal>
          ))}
        </div>

        {/* Illustrative Stories */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {studentStories.map((story, idx) => (
            <Reveal key={story.id} delayMs={idx * 70}>
              <article className="flex h-full flex-col border border-[#E5DFD3] bg-white p-7">
                <Quote
                  className="h-6 w-6 text-[#B38B4D]/60"
                  aria-hidden="true"
                />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#2A3747] sm:text-[15px]">
                  “{pick(story.quote)}”
                </p>

                <div className="mt-6 border-t border-[#ECE6DA] pt-4">
                  <p className="font-display text-lg font-semibold text-[#0D1B2A]">
                    {pick(story.studentName)}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5A6573]">
                    {pick(story.track)}
                  </p>
                  <p className="mt-3 bg-[#F3EFE7] px-3 py-2 text-xs font-medium text-[#0D1B2A]">
                    {pick(story.highlight)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Explicit Disclaimer Footer */}
        <p className="mt-6 text-xs leading-relaxed text-[#5A6573]">
          {t.success.demoDisclaimer}
        </p>
      </div>
    </section>
  );
}
