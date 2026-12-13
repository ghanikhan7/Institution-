"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="bg-[#FAF8F4] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photography */}
          <Reveal className="lg:col-span-5">
            <div className="relative border border-[#E5DFD3] bg-white p-2.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECE6DA]">
                <Image
                  src="/images/about-academy.jpg"
                  alt={t.about.campusTag}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center justify-between border-t border-[#E5DFD3] px-3 pt-3 pb-1 text-xs font-medium text-[#5A6573]">
                <span>{t.about.campusTag}</span>
                <span className="h-1.5 w-1.5 bg-[#B38B4D]" aria-hidden="true" />
              </div>
            </div>
          </Reveal>

          {/* Narrative */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />

            <p className="mt-6 text-lg font-medium leading-relaxed text-[#0D1B2A]">
              {t.about.lead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5A6573]">
              {t.about.body}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E5DFD3] py-7 sm:grid-cols-2">
              {t.about.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="font-display text-xl font-semibold text-[#0D1B2A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A6573]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#faculty"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#0D1B2A] transition-colors hover:text-[#B38B4D]"
              >
                <span>{t.about.cta}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#B38B4D] rtl:rotate-180"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
