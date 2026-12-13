"use client";

import React from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  tone = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : "text-start"}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-[#B38B4D]" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B38B4D]">
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-display text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-[#FAF8F4]" : "text-[#0D1B2A]"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-[#C5CFD9]" : "text-[#5A6573]"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
