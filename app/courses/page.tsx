import type { Metadata } from "next";

import { CoursePreviewSection } from "@/components/public/home/course-preview-section";
import { ExamPracticeSection } from "@/components/public/home/exam-practice-section";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import { PageHero } from "@/components/public/shared/page-hero";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Explore practical Italian language, speaking and career-focused learning programs from Italir Pothe.",
};

export default function CoursesPage() {
  return (
    <PublicPageShell>
      <PageHero
        actions={
          <>
            <DownloadAppButton size="lg" />
            <DownloadAppButton store="app-store" size="lg" />
          </>
        }
        description="Learn through structured lessons, practical examples, speaking activities, quizzes and measurable progress."
        eyebrow="Italian learning programs"
        title="Build skills for everyday life and professional growth"
      />

      <CoursePreviewSection showLink={false} />
      <ExamPracticeSection />

      <section className="bg-[#F3F5F1] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black tracking-[-0.045em] text-[#12240A] sm:text-4xl">
            Continue learning in the Italir Pothe app
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#55634D]">
            Italir Pothe is available on Google Play and the Apple App Store
            with courses, activities and progress tracking in one place.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <DownloadAppButton size="lg" />
            <DownloadAppButton store="app-store" size="lg" />
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
