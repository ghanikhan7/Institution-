"use client";

import React from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { programmes } from "@/data/programmes";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t, toggleLocale, pick } = useLanguage();

  return (
    <footer className="border-t border-[#22364C] bg-[#0D1B2A] text-[#C5CFD9]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center border border-[#C9A66B]/50 bg-[#172A40]">
                <span className="font-display text-lg font-semibold text-[#C9A66B]">
                  BP
                </span>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#FAF8F4]">
                  {pick(siteConfig.brand.name)}
                </p>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#C9A66B]">
                  {t.nav.campusLabel}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B0BCC9]">
              {t.footer.aboutText}
            </p>

            <button
              type="button"
              onClick={toggleLocale}
              className="mt-6 inline-flex items-center gap-2 border border-[#2B425C] px-4 py-2 text-xs font-semibold text-[#FAF8F4] transition-colors hover:border-[#C9A66B] hover:text-[#C9A66B] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#C9A66B]" aria-hidden="true" />
              <span>{t.nav.switchLanguage}</span>
            </button>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A66B]">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="transition-colors hover:text-[#FAF8F4]"
                  >
                    {pick(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A66B]">
              {t.footer.programmesTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {programmes.map((prog) => (
                <li key={prog.id}>
                  <a
                    href="#programmes"
                    className="transition-colors hover:text-[#FAF8F4]"
                  >
                    {pick(prog.title)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#C9A66B]">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A66B]"
                  aria-hidden="true"
                />
                <span>{pick(siteConfig.contact.campusAddress)}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#C9A66B]"
                  aria-hidden="true"
                />
                <a
                  href={siteConfig.contact.phoneHref}
                  dir="ltr"
                  className="transition-colors hover:text-[#FAF8F4]"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-[#C9A66B]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  dir="ltr"
                  className="break-all transition-colors hover:text-[#FAF8F4]"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Illustrative Notice */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#22364C] pt-8 text-xs text-[#8D9CAD] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <p>{pick(siteConfig.demoDisclaimer)}</p>
        </div>
      </div>
    </footer>
  );
}
