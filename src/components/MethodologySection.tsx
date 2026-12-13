"use client";

import React from "react";
import Image from "next/image";
import { methodologySteps } from "@/data/academy";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MethodologySection() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="methodology"
      className="border-t border-[#E5DFD3] bg-[#FAF8F4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Sticky Editorial Column */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeading
              eyebrow={t.methodology.eyebrow}
              title={t.methodology.title}
              subtitle={t.methodology.subtitle}
            />

            <div className="mt-8 border border-[#E5DFD3] bg-white p-2.5">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE6DA]">
                <Image
                  src="/images/methodology-teaching.jpg"
                  alt={t.methodology.imageNote}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
              <p className="px-2 pt-3 pb-1 text-xs leading-relaxed text-[#5A6573]">
                {t.methodology.imageNote}
              </p>
            </div>
          </Reveal>

          {/* 4-Stage Mastery Steps */}
          <div className="space-y-6 lg:col-span-7">
            {methodologySteps.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <div className="group border border-[#E5DFD3] bg-white p-7 transition-colors duration-300 hover:border-[#B38B4D] sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#0D1B2A] bg-[#0D1B2A] font-display text-xl font-semibold text-[#C9A66B]">
                      {item.step}
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B38B4D]">
                        {pick(item.subtitle)}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#0D1B2A]">
                        {pick(item.title)}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5A6573] sm:text-base">
                        {pick(item.description)}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
