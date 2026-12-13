"use client";

import React, { useEffect, useState } from "react";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { buildWhatsAppUrl, siteConfig } from "@/config/site";
import { programmes } from "@/data/programmes";
import { subjectCourses } from "@/data/subjects";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface AdmissionSectionProps {
  preselectedProgramme: string;
}

interface FormState {
  parentName: string;
  studentName: string;
  phone: string;
  email: string;
  grade: string;
  programme: string;
  mode: "campus" | "hybrid";
  notes: string;
}

const initialForm: FormState = {
  parentName: "",
  studentName: "",
  phone: "",
  email: "",
  grade: "",
  programme: "",
  mode: "campus",
  notes: "",
};

const gradeOptions = [
  { en: "Primary (Classes 1–5)", ar: "المرحلة الابتدائية (الصفوف 1–5)" },
  { en: "Middle School (Classes 6–8)", ar: "المرحلة المتوسطة (الصفوف 6–8)" },
  { en: "Secondary (Classes 9–10)", ar: "المرحلة الثانوية (الصفان 9–10)" },
  { en: "Intermediate (Classes 11–12)", ar: "المرحلة العليا (الصفان 11–12)" },
  {
    en: "Competitive Exam Candidate",
    ar: "مرشح للاختبارات التنافسية والقبول",
  },
];

export function AdmissionSection({
  preselectedProgramme,
}: AdmissionSectionProps) {
  const { locale, t, pick } = useLanguage();
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProgramme) {
      setForm((prev) => ({ ...prev, programme: preselectedProgramme }));
      setSubmitted(false);
    }
  }, [preselectedProgramme]);

  const programmeOptions = [
    ...programmes.map((p) => pick(p.title)),
    ...subjectCourses.map((s) => pick(s.name)),
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const buildFormWhatsAppLink = () => {
    const modeLabel =
      form.mode === "campus"
        ? t.admission.form.modes.campus
        : t.admission.form.modes.hybrid;

    const lines =
      locale === "ar"
        ? [
            "السلام عليكم أكاديمية برايت باث، أرغب في تقديم استفسار قبول:",
            form.parentName ? `ولي الأمر: ${form.parentName}` : "",
            form.studentName ? `الطالب: ${form.studentName}` : "",
            form.grade ? `المرحلة: ${form.grade}` : "",
            form.programme ? `البرنامج / المادة: ${form.programme}` : "",
            `نظام الدراسة: ${modeLabel}`,
            form.notes ? `ملاحظات: ${form.notes}` : "",
          ]
        : [
            "Hello BrightPath Academy, I would like to submit an admission enquiry:",
            form.parentName ? `Parent/Guardian: ${form.parentName}` : "",
            form.studentName ? `Student: ${form.studentName}` : "",
            form.grade ? `Stage/Grade: ${form.grade}` : "",
            form.programme ? `Programme / Subject: ${form.programme}` : "",
            `Preferred Mode: ${modeLabel}`,
            form.notes ? `Notes: ${form.notes}` : "",
          ];

    return buildWhatsAppUrl(lines.filter(Boolean).join("\n"));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !form.parentName.trim() ||
      !form.studentName.trim() ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.grade ||
      !form.programme
    ) {
      setError(t.admission.form.requiredError);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError(t.admission.form.emailError);
      return;
    }

    if (form.phone.replace(/\D/g, "").length < 8) {
      setError(t.admission.form.phoneError);
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <section
      id="admission"
      className="border-t border-[#E5DFD3] bg-[#FAF8F4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={t.admission.eyebrow}
            title={t.admission.title}
            subtitle={t.admission.subtitle}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Admissions Desk Info */}
          <Reveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between border border-[#0D1B2A] bg-[#0D1B2A] p-8 text-[#FAF8F4]">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A66B]">
                  {t.admission.infoTitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#C5CFD9]">
                  {t.admission.infoSubtitle}
                </p>

                <dl className="mt-8 space-y-6 border-t border-[#22364C] pt-7 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A66B]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold tracking-wider uppercase text-[#C9A66B]">
                        {t.admission.addressLabel}
                      </dt>
                      <dd className="mt-1 text-[#E5DFD3]">
                        {pick(siteConfig.contact.campusAddress)}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A66B]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold tracking-wider uppercase text-[#C9A66B]">
                        {t.admission.hoursLabel}
                      </dt>
                      <dd className="mt-1 text-[#E5DFD3]">
                        {pick(siteConfig.contact.hours)}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A66B]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold tracking-wider uppercase text-[#C9A66B]">
                        {t.admission.phoneLabel}
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={siteConfig.contact.phoneHref}
                          dir="ltr"
                          className="inline-block text-[#FAF8F4] transition-colors hover:text-[#C9A66B]"
                        >
                          {siteConfig.contact.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-10 border-t border-[#22364C] pt-6">
                <a
                  href={buildWhatsAppUrl(t.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[#B38B4D] px-5 text-xs font-semibold tracking-[0.12em] uppercase text-[#0D1B2A] transition-colors hover:bg-[#C9A66B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.admission.whatsappCta}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Admission Enquiry Form */}
          <Reveal delayMs={80} className="lg:col-span-8">
            <div className="border border-[#E5DFD3] bg-white p-7 sm:p-10">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-8 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#B38B4D] bg-[#F5EFE2] text-[#0D1B2A]">
                    <CheckCircle2 className="h-7 w-7 text-[#B38B4D]" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl font-semibold text-[#0D1B2A]">
                    {t.admission.form.successTitle}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5A6573] sm:text-base">
                    {t.admission.form.successBody}
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href={buildFormWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 bg-[#0D1B2A] px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors hover:bg-[#172A40]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#C9A66B]"
                        aria-hidden="true"
                      />
                      <span>{t.admission.form.continueWhatsapp}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(initialForm);
                        setSubmitted(false);
                      }}
                      className="h-11 border border-[#D8D0C1] bg-white px-6 text-xs font-semibold tracking-[0.12em] uppercase text-[#0D1B2A] transition-colors hover:border-[#0D1B2A] cursor-pointer"
                    >
                      {t.admission.form.newEnquiry}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {error ? (
                    <div
                      role="alert"
                      className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
                    >
                      {error}
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="parentName"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#2A3747]"
                      >
                        {t.admission.form.parentName} *
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        required
                        value={form.parentName}
                        onChange={handleChange}
                        placeholder={t.admission.form.parentNamePlaceholder}
                        className="mt-2 h-11 w-full border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 text-sm text-[#0D1B2A] placeholder:text-[#8E98A4] focus:border-[#0D1B2A] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="studentName"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#2A3747]"
                      >
                        {t.admission.form.studentName} *
                      </label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        required
                        value={form.studentName}
                        onChange={handleChange}
                        placeholder={t.admission.form.studentNamePlaceholder}
                        className="mt-2 h-11 w-full border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 text-sm text-[#0D1B2A] placeholder:text-[#8E98A4] focus:border-[#0D1B2A] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#2A3747]"
                      >
                        {t.admission.form.phone} *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder={t.admission.form.phonePlaceholder}
                        className="mt-2 h-11 w-full border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 text-sm text-[#0D1B2A] placeholder:text-[#8E98A4] focus:border-[#0D1B2A] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#2A3747]"
                      >
                        {t.admission.form.email} *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        dir="ltr"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder={t.admission.form.emailPlaceholder}
                        className="mt-2 h-11 w-full border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 text-sm text-[#0D1B2A] placeholder:text-[#8E98A4] focus:border-[#0D1B2A] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="grade"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#2A3747]"
                      >
                        {t.admission.form.grade} *
                      </label>
                      <select
                        id="grade"
                        name="grade"
                        required
                        value={form.grade}
                        onChange={handleChange}
                        className="mt-2 h-11 w-full border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 text-sm text-[#0D1B2A] focus:border-[#0D1B2A] focus:bg-white focus:outline-none"
                      >
                        <option value="">
                          {t.admission.form.gradePlaceholder}
                        </option>
                        {gradeOptions.map((g, idx) => (
                          <option key={idx} value={pick(g)}>
                            {pick(g)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="programme"
                        className="block text-xs font-semibold tracking-wider uppercase text-[#2A3747]"
                      >
                        {t.admission.form.programme} *
                      </label>
                      <select
                        id="programme"
                        name="programme"
                        required
                        value={form.programme}
                        onChange={handleChange}
                        className="mt-2 h-11 w-full border border-[#D8D0C1] bg-[#FAF8F4] px-3.5 text-sm text-[#0D1B2A] focus:border-[#0D1B2A] focus:bg-white focus:outline-none"
                      >
                        <option value="">
                          {t.admission.form.programmePlaceholder}
                        </option>
                        {programmeOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Study Mode */}
                  <fieldset>
                    <legend className="text-xs font-semibold tracking-wider uppercase text-[#2A3747]">
                      {t.admission.form.mode}
                    </legend>
                    <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(["campus", "hybrid"] as const).map((modeKey) => {
                        const checked = form.mode === modeKey;
                        return (
                          <label
                            key={modeKey}
                            className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm transition-colors ${
                              checked
                                ? "border-[#0D1B2A] bg-[#F3EFE7] font-semibold text-[#0D1B2A]"
                                : "border-[#D8D0C1] bg-white text-[#5A6573]"
                            }`}
                          >
                            <input
                              type="radio"
                              name="mode"
                              value={modeKey}
                              checked={checked}
                              onChange={handleChange}
                              className="accent-[#0D1B2A]"
                            />
                            <span>{t.admission.form.modes[modeKey]}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs font-semibold tracking-wider uppercase text-[#2A3747]"
                    >
                      {t.admission.form.notes}
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={form.notes}
                      onChange={handleChange}
                      placeholder={t.admission.form.notesPlaceholder}
                      className="mt-2 w-full border border-[#D8D0C1] bg-[#FAF8F4] p-3.5 text-sm text-[#0D1B2A] placeholder:text-[#8E98A4] focus:border-[#0D1B2A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center gap-2 bg-[#0D1B2A] px-7 text-xs font-semibold tracking-[0.12em] uppercase text-[#FAF8F4] transition-colors hover:bg-[#172A40] cursor-pointer"
                    >
                      <span>{t.admission.form.submit}</span>
                      <ArrowRight
                        className="h-4 w-4 text-[#C9A66B] rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={buildFormWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center justify-center gap-2 border border-[#D8D0C1] bg-white px-6 text-xs font-semibold tracking-[0.1em] uppercase text-[#0D1B2A] transition-colors hover:border-[#B38B4D] hover:text-[#B38B4D]"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#B38B4D]"
                        aria-hidden="true"
                      />
                      <span>{t.admission.form.whatsappSubmit}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
