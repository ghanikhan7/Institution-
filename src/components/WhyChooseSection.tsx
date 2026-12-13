"use client";

import React from "react";
import { whyChooseItems } from "@/data/academy";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseSection() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="why-choose"
      className="bg-[#0D1B2A] py-20 text-[#FAF8F4] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.whyChoose.eyebrow}
            title={t.whyChoose.title}
            subtitle={t.whyChoose.subtitle}
            tone="dark"
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 border-t border-s border-[#22364C] md:grid-cols-2 lg:grid-cols-3">
          {whyChooseItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 50}
              className="border-e border-b border-[#22364C] p-8 transition-colors duration-300 hover:bg-[#132538]"
            >
              <span className="font-display text-3xl font-semibold text-[#C9A66B]">
                {item.number}
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-[#FAF8F4]">
                {pick(item.title)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C5CFD9]">
                {pick(item.description)}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
