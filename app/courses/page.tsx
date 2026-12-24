import type { Metadata } from "next";

import { CoursePreviewSection } from "@/components/public/home/course-preview-section";
import { ExamPracticeSection } from "@/components/public/home/exam-practice-section";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import { PageHero } from "@/components/public/shared/page-hero";

export const metadata: Metadata = {
  alternates: { canonical: "/courses" },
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
        description="ধাপে ধাপে লেসন, বাস্তব উদাহরণ, কথা বলার অনুশীলন ও কুইজ দিয়ে ইতালিয়ান শিখুন, আমাদের মোবাইল অ্যাপে।"
        eyebrow="Italian learning programs"
        title="জীবন ও কাজের জন্য ইতালিয়ান শিখুন, ধাপে ধাপে"
      />

      <CoursePreviewSection />
      <ExamPracticeSection />

      <section className="bg-[#F3F5F1] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold leading-[1.35] text-[#12240A] sm:text-4xl">
            আজই অ্যাপে শেখা শুরু করুন
          </h2>
          <p
            className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#55634D]"
            lang="bn"
          >
            সব কোর্স, অনুশীলন আর আপনার অগ্রগতি এক অ্যাপে। Google Play ও App
            Store থেকে ডাউনলোড করুন।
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
