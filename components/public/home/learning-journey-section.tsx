import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/public/shared/section-heading";

const journey = [
  {
    step: "01",
    title: "Start with your level",
    description: "ধাপে ধাপে লেসন করে শক্ত ভিত্তি তৈরি করুন।",
  },
  {
    step: "02",
    title: "Practice real Italian",
    description: "শব্দ, গ্রামার, কথা বলা ও প্রতিদিনের পরিস্থিতির অনুশীলন করুন।",
  },
  {
    step: "03",
    title: "Complete assessments",
    description: "কুইজ ও ফাইনাল পরীক্ষা দিয়ে নিজের অগ্রগতি দেখুন।",
  },
];

export function LearningJourneySection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <SectionHeading
            description="প্রথম লেসন থেকে ফাইনাল পরীক্ষা পর্যন্ত একটি পরিষ্কার পথ।"
            eyebrow="How it works"
            title="A guided learning journey"
          />

          <Link
            href="/courses"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#276302] px-6 py-3 text-sm font-bold !text-white transition-all hover:bg-[#1C4A04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-2"
          >
            View learning programs
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>

        <div className="grid gap-4">
          {journey.map((item) => (
            <article
              className="relative overflow-hidden rounded-2xl border border-[#E4E8E1] bg-white p-6 shadow-sm"
              key={item.step}
            >
              <span className="absolute right-5 top-4 text-4xl font-black text-[#ECF2EE]">
                {item.step}
              </span>
              <CheckCircle2
                aria-hidden="true"
                className="text-[#276302]"
                size={26}
              />
              <h3 className="relative mt-4 text-xl font-black tracking-[-0.03em] text-[#12240A]">
                {item.title}
              </h3>
              <p className="relative mt-3 leading-7 text-[#55634D]" lang="bn">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
