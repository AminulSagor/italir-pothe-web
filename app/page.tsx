import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { CSSProperties } from "react";

import { BookSection } from "@/components/public/home/book-section";
import { CareerTracksSection } from "@/components/public/home/career-tracks-section";
import { CoursePreviewSection } from "@/components/public/home/course-preview-section";
import { CvBuilderSection } from "@/components/public/home/cv-builder-section";
import { DailyPracticeSection } from "@/components/public/home/daily-practice-section";
import { ExamPracticeSection } from "@/components/public/home/exam-practice-section";
import { FinalCtaSection } from "@/components/public/home/final-cta-section";
import { FreeSection } from "@/components/public/home/free-section";
import { HeroSection } from "@/components/public/home/hero-section";
import { LearningJourneySection } from "@/components/public/home/learning-journey-section";
import { WebinarSection } from "@/components/public/home/webinar-section";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";

// The mobile app's typeface, used on the home page only.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const homeTheme = {
  fontFamily:
    "var(--font-jakarta), var(--font-noto-sans-bengali), sans-serif",
  "--eyebrow-color": "#276302",
} as CSSProperties;

export const metadata: Metadata = {
  title: "Learn Italian with Bangla-Friendly Guidance",
  description:
    "Explore Italir Pothe courses, career learning, CILS A2 exam practice, CV builder, live webinars and printed Italian-learning books.",
};

export default function HomePage() {
  return (
    <div className={jakarta.variable} style={homeTheme}>
      <PublicPageShell>
        <HeroSection />
        <FreeSection />
        <CareerTracksSection />
        <CoursePreviewSection />
        <ExamPracticeSection />
        <CvBuilderSection />
        <DailyPracticeSection />
        <LearningJourneySection />
        <BookSection />
        <WebinarSection />
        <FinalCtaSection />
      </PublicPageShell>
    </div>
  );
}
