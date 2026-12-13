"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { campusSpaces, type CampusSpace } from "@/data/academy";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CampusGallerySection() {
  const { t, pick } = useLanguage();
  const [lightbox, setLightbox] = useState<CampusSpace | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="campus"
      className="border-t border-[#E5DFD3] bg-[#F3EFE7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.campus.eyebrow}
            title={t.campus.title}
            subtitle={t.campus.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {campusSpaces.map((space, idx) => (
            <Reveal key={space.id} delayMs={idx * 65}>
              <figure className="group overflow-hidden border border-[#E5DFD3] bg-white transition-colors duration-300 hover:border-[#B38B4D]">
                <button
                  type="button"
                  onClick={() => setLightbox(space)}
                  aria-label={pick(space.title)}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#ECE6DA] text-start cursor-pointer"
                >
                  <Image
                    src={space.image}
                    alt={pick(space.title)}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 end-3 inline-flex h-9 w-9 items-center justify-center bg-[#0D1B2A]/80 text-[#FAF8F4] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="p-6">
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B38B4D]">
                    {pick(space.category)}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0D1B2A]">
                    {pick(space.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A6573]">
                    {pick(space.description)}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pick(lightbox.title)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1B2A]/85 p-4 backdrop-blur-xs"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative w-full max-w-4xl border border-[#E5DFD3]/30 bg-[#0D1B2A]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close gallery preview"
              className="absolute top-4 end-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#0D1B2A]/90 text-[#FAF8F4] transition-colors hover:bg-[#B38B4D] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={lightbox.image}
                alt={pick(lightbox.title)}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
            <div className="p-6 text-[#FAF8F4]">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A66B]">
                {pick(lightbox.category)}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold">
                {pick(lightbox.title)}
              </h3>
              <p className="mt-2 text-sm text-[#C5CFD9]">
                {pick(lightbox.description)}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
