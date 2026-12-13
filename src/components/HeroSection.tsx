"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, BookOpenCheck, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E5DFD3] bg-[#FAF8F4]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-24">
        {/* Editorial Left / Start Column */}
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-3 border border-[#E5DFD3] bg-white px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 bg-[#B38B4D]" aria-hidden="true" />
            <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0D1B2A]">
              {t.hero.eyebrow}
            </span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#0D1B2A] sm:text-5xl lg:text-[3.75rem]">
            <span className="block">{t.hero.headlineLine1}</span>
            <span className="block">{t.hero.headlineLine2}</span>
            <span className="block text-[#B38B4D]">
              {t.hero.headlineHighlight}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A6573] sm:text-lg">
            {t.hero.description}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#admission"
              className="inline-flex h-12 items-center justify-center gap-2.5 bg-[#0D1B2A] px-7 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors hover:bg-[#172A40]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 text-[#C9A66B] rtl:rotate-180"
                aria-hidden="true"
              />
            </a>

            <a
              href="#programmes"
              className="inline-flex h-12 items-center justify-center gap-2.5 border border-[#0D1B2A]/25 bg-white px-7 text-xs font-semibold tracking-[0.12em] uppercase text-[#0D1B2A] transition-colors hover:border-[#0D1B2A] hover:bg-[#F3EFE7]"
            >
              <BookOpenCheck className="h-4 w-4 text-[#B38B4D]" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <ul className="mt-10 grid grid-cols-1 gap-3 border-t border-[#E5DFD3] pt-7 sm:grid-cols-3">
            {t.hero.trustItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs font-medium leading-snug text-[#2A3747]"
              >
                <Check
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B38B4D]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Editorial Photography Column */}
        <div className="relative lg:col-span-6">
          <div className="relative border border-[#E5DFD3] bg-white p-2.5 shadow-[0_24px_60px_-28px_rgba(13,27,42,0.22)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE6DA]">
              <Image
                src="/images/hero-campus.jpg"
                alt={t.hero.imageCaptionTitle}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/45 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF8F4]">
                <p className="font-display text-lg font-semibold leading-tight">
                  {t.hero.imageCaptionTitle}
                </p>
                <p className="mt-1 text-xs text-[#E5DFD3]">
                  {t.hero.imageCaptionSubtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Floating Editorial Stat Plaque */}
          <div className="mt-4 flex items-center justify-between border border-[#E5DFD3] bg-[#0D1B2A] px-6 py-4 text-[#FAF8F4] sm:absolute sm:-bottom-6 sm:start-6 sm:mt-0 sm:w-72 sm:shadow-xl">
            <div>
              <p className="font-display text-2xl font-semibold text-[#C9A66B]">
                {t.hero.floatingStatValue}
              </p>
              <p className="mt-0.5 text-xs tracking-wide text-[#D4DCE4]">
                {t.hero.floatingStatLabel}
              </p>
            </div>
            <span className="h-10 w-px bg-[#C9A66B]/30" aria-hidden="true" />
            <span className="font-display text-xs tracking-[0.2em] uppercase text-[#C9A66B]">
              KSA
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
