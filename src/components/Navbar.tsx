"use client";

import React, { useEffect, useState } from "react";
import { Globe, Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const { locale, t, toggleLocale, pick } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E5DFD3] bg-[#FAF8F4]/95 backdrop-blur-md shadow-[0_1px_12px_rgba(13,27,42,0.04)]"
          : "border-b border-[#E5DFD3]/70 bg-[#FAF8F4]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Emblem */}
        <a
          href="#top"
          className="group flex items-center gap-3.5 focus-visible:outline-none"
          aria-label={pick(siteConfig.brand.name)}
        >
          <div className="flex h-10 w-10 items-center justify-center border border-[#0D1B2A] bg-[#0D1B2A] text-[#FAF8F4] transition-colors group-hover:border-[#B38B4D] group-hover:bg-[#172A40]">
            <span className="font-display text-lg font-semibold tracking-wider text-[#C9A66B]">
              BP
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-xl font-semibold leading-none tracking-tight text-[#0D1B2A]">
              {pick(siteConfig.brand.name)}
            </span>
            <span className="mt-1 text-[11px] font-medium tracking-[0.14em] uppercase text-[#5A6573]">
              {t.nav.campusLabel}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-[#2A3747] transition-colors hover:text-[#B38B4D]"
            >
              {pick(item.label)}
            </a>
          ))}
        </nav>

        {/* Actions: Language Switcher & Admissions CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === "en" ? "Switch to Arabic" : "Switch to English"
            }
            className="inline-flex h-10 items-center gap-2 border border-[#D8D0C1] bg-white px-3.5 text-xs font-semibold tracking-wide text-[#0D1B2A] transition-colors hover:border-[#B38B4D] hover:text-[#B38B4D] cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-[#B38B4D]" aria-hidden="true" />
            <span>{t.nav.switchLanguage}</span>
          </button>

          <a
            href="#admission"
            className="hidden h-10 items-center gap-2 bg-[#0D1B2A] px-5 text-xs font-semibold tracking-[0.1em] uppercase text-[#FAF8F4] transition-colors hover:bg-[#172A40] sm:inline-flex"
          >
            <span>{t.nav.admissionsCta}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-[#C9A66B] rtl:-scale-x-100"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#D8D0C1] bg-white text-[#0D1B2A] transition-colors hover:border-[#0D1B2A] lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#E5DFD3] bg-[#FAF8F4] lg:hidden"
        >
          <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-[#E5DFD3]"
            >
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className="py-3.5 text-base font-medium text-[#0D1B2A] transition-colors hover:text-[#B38B4D]"
                >
                  {pick(item.label)}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href="#admission"
                onClick={handleNavClick}
                className="inline-flex h-11 items-center justify-center gap-2 bg-[#0D1B2A] px-5 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF8F4]"
              >
                <span>{t.nav.admissionsCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#C9A66B] rtl:-scale-x-100"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
