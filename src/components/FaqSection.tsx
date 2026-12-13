"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqItems } from "@/data/academy";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  const { t, pick } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  return (
    <section
      id="faq"
      className="border-t border-[#E5DFD3] bg-[#F3EFE7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow={t.faq.eyebrow}
              title={t.faq.title}
              subtitle={t.faq.subtitle}
            />
          </Reveal>

          <div className="divide-y divide-[#DED6C7] border-y border-[#DED6C7] lg:col-span-8">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="bg-transparent">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-4 py-6 text-start transition-colors hover:text-[#B38B4D] cursor-pointer"
                    >
                      <span className="font-display text-xl font-semibold text-[#0D1B2A] sm:text-2xl">
                        {pick(item.question)}
                      </span>
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#D8D0C1] bg-white text-[#0D1B2A]"
                        aria-hidden="true"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#B38B4D]" />
                        ) : (
                          <Plus className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {isOpen ? (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-6 pe-12 text-sm leading-relaxed text-[#5A6573] sm:text-base"
                    >
                      {pick(item.answer)}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
