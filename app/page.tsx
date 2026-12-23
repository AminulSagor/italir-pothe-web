import type { Metadata } from "next";

import { AppFeaturesSection } from "@/components/public/home/app-features-section";
import { BookSection } from "@/components/public/home/book-section";
import { CareerTracksSection } from "@/components/public/home/career-tracks-section";
import { CoursesSection } from "@/components/public/home/courses-section";
import { CvBuilderSection } from "@/components/public/home/cv-builder-section";
import { DailyPracticeSection } from "@/components/public/home/daily-practice-section";
import { FinalCtaSection } from "@/components/public/home/final-cta-section";
import { HeroSection } from "@/components/public/home/hero-section";
import { ProCourseSection } from "@/components/public/home/pro-course-section";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { WhatsAppBanner } from "@/components/public/shared/whatsapp-banner";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: "Learn Italian with Bangla-Friendly Guidance",
  description:
    "Explore Italir Pothe courses, career learning, CILS A2 exam practice, CV builder, live webinars and printed Italian-learning books.",
};

export default function HomePage() {
  return (
    <PublicPageShell>
      <HeroSection />
      <AppFeaturesSection />
      <CoursesSection />
      <CvBuilderSection />
      <CareerTracksSection />
      <ProCourseSection />
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <WhatsAppBanner />
      </div>
      <BookSection />
      <DailyPracticeSection />
      <FinalCtaSection />
    </PublicPageShell>
  );
}
