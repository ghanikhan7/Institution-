# BrightPath Academy — أكاديمية برايت باث

A premium, bilingual (**English / Arabic with full RTL**) website for **BrightPath Academy**, a fictional modern tuition and academic foundations institute tailored for the Saudi Arabia market (Riyadh).

> **Demonstration Notice:** BrightPath Academy is a fictional educational institution created as a portfolio demonstration showcase. Sample outcomes, schedules, contact details, and faculty profiles are illustrative and do not represent real accreditations or verified examination results.

---

## Key Features

- **Full Bilingual Experience (EN / العربية) & RTL Mirroring:** Seamless client-side language switcher that dynamically updates `<html lang="en|ar" dir="ltr|rtl">`, persists user preference in `localStorage`, swaps typography (`Cormorant Garamond` + `Plus Jakarta Sans` for English; `Amiri` + `IBM Plex Sans Arabic` for Arabic), and mirrors directional icons and layout spacing.
- **Editorial Academic Visual Identity:** Refined Warm Ivory (`#FAF8F4`), Deep Midnight Navy (`#0D1B2A`), Muted Gold (`#B38B4D`), and Soft Neutral Grey (`#5A6573`) palette with architectural hairline borders, generous whitespace, and subtle scroll-reveal animations.
- **Complete 15-Section Architecture:**
  1. Sticky Navigation with English / العربية switcher & responsive mobile drawer
  2. Editorial Hero with admissions & programme CTAs and classroom photography
  3. About the Academy
  4. Academic Programmes with stage filters (Primary 1–5, Middle 6–8, Secondary 9–10, Intermediate 11–12, Competitive Exam Preparation) and an interactive **Programme Details Modal**
  5. Subjects & Courses with category filtering (Mathematics, General Science, Physics, Chemistry, Biology, English Language & Academic Writing, Competitive Exam Preparation)
  6. Why Choose Us (6 institutional commitments)
  7. Teaching Methodology (4-stage Academic Mastery Cycle)
  8. Faculty Profiles (4 subject specialists with local portraits)
  9. Student Progress & Achievements (explicitly labelled illustrative demo content)
  10. Learning Environment / Campus Gallery with interactive lightbox preview
  11. Class Schedules & Batches (filterable desktop table & mobile card layout)
  12. Frequently Asked Questions (accessible accordion)
  13. Admission Enquiry Form (validated form, pre-filled programme/subject from CTAs across the page, confirmation state, and direct WhatsApp handoff)
  14. Floating & inline WhatsApp Admissions integration
  15. Complete Editorial Footer
- **Optimised Local Photography:** 15 distinct local `.jpg` educational photographs stored in `public/images/` and rendered through `next/image`.

---

## Project Structure

```text
├── public/
│   └── images/                  # 15 local educational photographs
├── src/
│   ├── app/
│   │   ├── globals.css          # Design tokens, RTL font rules, subtle animations
│   │   ├── layout.tsx           # Google Fonts (EN + AR) and LanguageProvider
│   │   └── page.tsx             # Main entry page
│   ├── components/
│   │   ├── ui/                  # Reusable Reveal & SectionHeading primitives
│   │   ├── BrightPathApp.tsx    # Top-level interactive coordinator
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProgrammesSection.tsx
│   │   ├── SubjectsSection.tsx
│   │   ├── WhyChooseSection.tsx
│   │   ├── MethodologySection.tsx
│   │   ├── FacultySection.tsx
│   │   ├── StudentSuccessSection.tsx
│   │   ├── CampusGallerySection.tsx
│   │   ├── SchedulesSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── AdmissionSection.tsx
│   │   ├── WhatsAppFloat.tsx
│   │   └── Footer.tsx
│   ├── config/
│   │   └── site.ts              # Brand details, contact info, WhatsApp helper, nav
│   ├── context/
│   │   └── LanguageContext.tsx  # EN/AR state, RTL syncing, persistence
│   ├── data/
│   │   ├── programmes.ts        # Academic programmes & filters
│   │   ├── subjects.ts          # Subjects & course catalog
│   │   └── academy.ts           # Faculty, methodology, campus, schedules, FAQs
│   └── i18n/
│       └── translations.ts      # Complete English & Arabic UI strings
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

---

## Local Development Setup

### Prerequisites

- **Node.js** 20+ (tested on Node v24)
- **npm** 10+

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Quality Checks & Production Build

```bash
# TypeScript type checking
npm run typecheck

# Production build
npm run build

# Start production server
npm run start
```

---

## Customization

- **Contact Details & WhatsApp:** Update `src/config/site.ts` (`contact.phoneDisplay`, `contact.whatsappNumber`, `contact.email`, `contact.campusAddress`, and `contact.hours`).
- **Programmes & Subjects:** Edit `src/data/programmes.ts` and `src/data/subjects.ts`.
- **Faculty, Schedules, FAQs & Campus:** Edit `src/data/academy.ts`.
- **Translations:** Update English and Arabic copy in `src/i18n/translations.ts`.

---

## Deployment (Vercel)

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`).
4. Click **Deploy** — no external environment variables or databases are required.
