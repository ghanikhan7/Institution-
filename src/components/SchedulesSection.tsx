"use client";

import React, { useState } from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { scheduleBatches } from "@/data/academy";
import { programmeFilters, type ProgrammeStage } from "@/data/programmes";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SchedulesSectionProps {
  onSelectForEnquiry: (programmeTitle: string) => void;
}

export function SchedulesSection({
  onSelectForEnquiry,
}: SchedulesSectionProps) {
  const { t, pick } = useLanguage();
  const [stageFilter, setStageFilter] = useState<ProgrammeStage>("all");

  const filtered =
    stageFilter === "all"
      ? scheduleBatches
      : scheduleBatches.filter((b) => b.stage === stageFilter);

  return (
    <section
      id="schedules"
      className="border-t border-[#E5DFD3] bg-[#FAF8F4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.schedules.eyebrow}
            title={t.schedules.title}
            subtitle={t.schedules.subtitle}
          />
        </Reveal>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label={t.schedules.eyebrow}
          className="mt-10 flex flex-wrap gap-2"
        >
          {programmeFilters.map((filter) => {
            const active = stageFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageFilter(filter.id)}
                className={`px-4 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer ${
                  active
                    ? "border border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF8F4]"
                    : "border border-[#D8D0C1] bg-white text-[#2A3747] hover:border-[#B38B4D]"
                }`}
              >
                {filter.id === "all"
                  ? t.schedules.allBatches
                  : pick(filter.label)}
              </button>
            );
          })}
        </div>

        {/* Desktop Table */}
        <Reveal className="mt-8 hidden overflow-x-auto border border-[#E5DFD3] bg-white lg:block">
          <table className="w-full border-collapse text-start">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#F3EFE7] text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5A6573]">
                <th className="px-6 py-4 text-start">
                  {t.schedules.columns.batch}
                </th>
                <th className="px-6 py-4 text-start">
                  {t.schedules.columns.programme}
                </th>
                <th className="px-6 py-4 text-start">
                  {t.schedules.columns.days}
                </th>
                <th className="px-6 py-4 text-start">
                  {t.schedules.columns.time}
                </th>
                <th className="px-6 py-4 text-start">
                  {t.schedules.columns.mode}
                </th>
                <th className="px-6 py-4 text-start">
                  {t.schedules.columns.status}
                </th>
                <th className="px-6 py-4 text-end">
                  {t.schedules.columns.action}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE6DA] text-sm">
              {filtered.map((batch) => (
                <tr
                  key={batch.id}
                  className="transition-colors hover:bg-[#FAF8F4]"
                >
                  <td className="px-6 py-5 font-mono text-xs font-semibold text-[#B38B4D]">
                    {batch.batchCode}
                  </td>
                  <td className="px-6 py-5 font-semibold text-[#0D1B2A]">
                    {pick(batch.programme)}
                  </td>
                  <td className="px-6 py-5 text-[#2A3747]">
                    {pick(batch.days)}
                  </td>
                  <td className="px-6 py-5 text-[#2A3747]">
                    {pick(batch.time)}
                  </td>
                  <td className="px-6 py-5 text-[#5A6573]">
                    {pick(batch.mode)}
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold ${
                        batch.statusTone === "open"
                          ? "bg-[#EDF5F0] text-[#1D5B3A]"
                          : "bg-[#F5EFE2] text-[#8A6124]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          batch.statusTone === "open"
                            ? "bg-[#1D5B3A]"
                            : "bg-[#B38B4D]"
                        }`}
                        aria-hidden="true"
                      />
                      {pick(batch.seatsStatus)}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-end">
                    <button
                      type="button"
                      onClick={() => onSelectForEnquiry(pick(batch.programme))}
                      className="border border-[#0D1B2A] px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#0D1B2A] transition-colors hover:bg-[#0D1B2A] hover:text-[#FAF8F4] cursor-pointer"
                    >
                      {t.schedules.reserveSeat}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:hidden">
          {filtered.map((batch) => (
            <div
              key={batch.id}
              className="border border-[#E5DFD3] bg-white p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#B38B4D]">
                  {batch.batchCode}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold ${
                    batch.statusTone === "open"
                      ? "bg-[#EDF5F0] text-[#1D5B3A]"
                      : "bg-[#F5EFE2] text-[#8A6124]"
                  }`}
                >
                  {pick(batch.seatsStatus)}
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl font-semibold text-[#0D1B2A]">
                {pick(batch.programme)}
              </h3>

              <div className="mt-4 space-y-2 border-t border-[#ECE6DA] pt-4 text-xs text-[#2A3747]">
                <p className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-[#B38B4D]" aria-hidden="true" />
                  <span>{pick(batch.days)}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#B38B4D]" aria-hidden="true" />
                  <span>{pick(batch.time)}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-[#B38B4D]" aria-hidden="true" />
                  <span>{pick(batch.mode)}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectForEnquiry(pick(batch.programme))}
                className="mt-5 w-full border border-[#0D1B2A] py-2.5 text-xs font-semibold tracking-wider uppercase text-[#0D1B2A] transition-colors hover:bg-[#0D1B2A] hover:text-[#FAF8F4] cursor-pointer"
              >
                {t.schedules.reserveSeat}
              </button>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#5A6573]">{t.schedules.scheduleNote}</p>
      </div>
    </section>
  );
}
