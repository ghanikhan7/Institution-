export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export const siteConfig = {
  brand: {
    name: {
      en: "BrightPath Academy",
      ar: "أكاديمية برايت باث",
    },
    shortName: {
      en: "BrightPath",
      ar: "برايت باث",
    },
    tagline: {
      en: "Academic Foundations & Examination Readiness",
      ar: "تأسيس أكاديمي متين واستعداد منهجي للاختبارات",
    },
    established: "2018",
  },
  contact: {
    phoneDisplay: "+966 11 000 4820",
    phoneHref: "tel:+966110004820",
    whatsappNumber: "966500004820",
    whatsappDisplay: "+966 50 000 4820",
    email: "admissions@brightpath-academy.example",
    campusAddress: {
      en: "Al Olaya District, King Fahd Road, Riyadh 12214, Saudi Arabia",
      ar: "حي العليا، طريق الملك فهد، الرياض 12214، المملكة العربية السعودية",
    },
    hours: {
      en: "Sunday – Thursday: 2:00 PM – 9:00 PM | Saturday: 10:00 AM – 6:00 PM",
      ar: "الأحد – الخميس: 2:00 مساءً – 9:00 مساءً | السبت: 10:00 صباحاً – 6:00 مساءً",
    },
  },
  navigation: [
    { id: "about", label: { en: "About", ar: "عن الأكاديمية" } },
    { id: "programmes", label: { en: "Programmes", ar: "البرامج الأكاديمية" } },
    { id: "subjects", label: { en: "Subjects", ar: "المواد والدورات" } },
    { id: "methodology", label: { en: "Methodology", ar: "المنهجية" } },
    { id: "faculty", label: { en: "Faculty", ar: "الهيئة التعليمية" } },
    { id: "schedules", label: { en: "Schedules", ar: "الجداول والمجموعات" } },
    { id: "faq", label: { en: "FAQ", ar: "الأسئلة الشائعة" } },
  ],
  demoDisclaimer: {
    en: "BrightPath Academy is a fictional educational institution created as a demonstration showcase. Sample outcomes, schedules, and profiles are illustrative.",
    ar: "أكاديمية برايت باث مؤسسة تعليمية افتراضية صُممت كمشروع عرض توضيحي، والنتائج والجداول والملفات المعروضة هي نماذج إرشادية فقط.",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}
