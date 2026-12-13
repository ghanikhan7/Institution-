import type { Metadata } from "next";
import {
  Amiri,
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const serifEn = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif-en",
  display: "swap",
});

const sansEn = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-en",
  display: "swap",
});

const serifAr = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-serif-ar",
  display: "swap",
});

const sansAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-ar",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BrightPath Academy | أكاديمية برايت باث — Academic Foundations & Exam Readiness",
  description:
    "BrightPath Academy is a modern bilingual tuition and educational institute in Riyadh helping students across Classes 1–12 build strong academic foundations and prepare for examinations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${serifEn.variable} ${sansEn.variable} ${serifAr.variable} ${sansAr.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#FAF8F4] text-[#1A2430] selection:bg-[#0D1B2A] selection:text-[#FAF8F4]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
