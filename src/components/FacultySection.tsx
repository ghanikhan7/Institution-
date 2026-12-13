"use client";

import React from "react";
import Image from "next/image";
import { facultyMembers } from "@/data/academy";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FacultySection() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="faculty"
      className="border-t border-[#E5DFD3] bg-[#F3EFE7] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow={t.faculty.eyebrow}
              title={t.faculty.title}
              subtitle={t.faculty.subtitle}
            />
          </Reveal>
          <p className="text-xs font-medium text-[#5A6573]">
            {t.faculty.illustrativeNote}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {facultyMembers.map((member, idx) => (
            <Reveal key={member.id} delayMs={idx * 65}>
              <article className="group flex h-full flex-col border border-[#E5DFD3] bg-white transition-all duration-300 hover:border-[#B38B4D]">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#ECE6DA]">
                  <Image
                    src={member.image}
                    alt={pick(member.name)}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#B38B4D]">
                    {pick(member.department)}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0D1B2A]">
                    {pick(member.name)}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#2A3747]">
                    {pick(member.role)}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#5A6573]">
                    {pick(member.bio)}
                  </p>
                  <div className="mt-4 border-t border-[#ECE6DA] pt-3.5 text-[11px] font-medium text-[#5A6573]">
                    <p>{pick(member.credentials)}</p>
                    <p className="mt-1 font-semibold text-[#0D1B2A]">
                      {pick(member.experience)}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
