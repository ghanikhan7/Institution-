"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export function WhatsAppFloat() {
  const { t } = useLanguage();

  return (
    <a
      href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.floatingLabel}
      className="fixed bottom-6 end-6 z-40 inline-flex items-center gap-2.5 border border-[#C9A66B]/40 bg-[#0D1B2A] px-4 py-3 text-xs font-semibold tracking-wide text-[#FAF8F4] shadow-[0_12px_32px_rgba(13,27,42,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C9A66B] hover:bg-[#172A40]"
    >
      <span className="flex h-7 w-7 items-center justify-center bg-[#1F7A4C] text-white">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">{t.whatsapp.floatingLabel}</span>
    </a>
  );
}
