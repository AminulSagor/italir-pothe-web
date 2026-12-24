import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentType, CSSProperties } from "react";

import {
  CourseVisual,
  ListeningVisual,
  SpeakingVisual,
  StarterVisual,
} from "@/components/public/home/feature-visuals";
import { LiveCourses } from "@/components/public/shared/live-courses";

interface HomeCourse {
  title: string;
  description: string;
  visual: ComponentType;
  label: "ফ্রি" | "প্রো";
  /** What is free in a paid course. */
  freePart?: string;
  /** The best part of the course. */
  highlight?: string;
}

const courses: HomeCourse[] = [
  {
    title: "ইতালিয়ান ভাষা সহজ পাঠ",
    description: "A0 থেকে CILS A2, সিলেবাস ধরে পূর্ণাঙ্গ কোর্স।",
    visual: CourseVisual,
    label: "প্রো",
    freePart: "প্রথম ৪টি ভিডিও ফ্রি",
    highlight: "CILS A2 সিমুলেশনসহ",
  },
  {
    title: "শূন্য থেকে ইতালিয়ান",
    description: "A0 থেকে A1, একদম শুরু থেকে।",
    visual: StarterVisual,
    label: "ফ্রি",
  },
  {
    title: "Listening A1\u2060–\u2060A2",
    description: "ইতালিয়ান শোনা ও বোঝার কোর্স।",
    visual: ListeningVisual,
    label: "ফ্রি",
  },
  {
    title: "Speaking CILS A2",
    description: "পরীক্ষার জন্য ইতালিয়ান বলার কোর্স।",
    visual: SpeakingVisual,
    label: "ফ্রি",
  },
];

/** The live and recorded courses, apart from the tools in the app. */
export function CoursesSection() {
  return (
    <section className="bg-white py-16 text-[#12240A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" lang="bn">
        <h2 className="text-4xl font-bold leading-[1.3] sm:text-6xl sm:leading-[1.2]">
          আমাদের কোর্সগুলো
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-[#55634D] sm:text-xl">
          শিক্ষকের সাথে লাইভ, অথবা নিজের সময়মতো রেকর্ডেড কোর্সে শিখুন।
        </p>

        <LiveCourses className="mt-10" />

        <h3 className="mt-12 text-2xl font-bold leading-[1.4] sm:mt-14 sm:text-3xl">
          অ্যাপের রেকর্ডেড কোর্স
        </h3>
        <ul className="mt-5 grid gap-4 sm:gap-5 lg:grid-cols-2">
          {courses.map(
            ({
              title,
              description,
              visual: Visual,
              label,
              freePart,
              highlight,
            }) => {
              const pro = label === "প্রো";

              return (
                <li
                  className={`grid rounded-[1.75rem] p-2.5 sm:grid-cols-[15rem_1fr] ${
                    pro ? "bg-[#276302] text-white" : "bg-[#F3F5F1]"
                  }`}
                  key={title}
                  style={{ "--tone": "#276302" } as CSSProperties}
                >
                  <div
                    aria-hidden="true"
                    className={`grid h-32 place-items-center overflow-hidden rounded-[1.3rem] px-4 text-[#12240A] sm:h-full sm:min-h-44 ${
                      pro ? "bg-[#EAF0E7]" : "bg-[#DFE8DA]"
                    }`}
                  >
                    <Visual />
                  </div>
                  <div className="flex flex-col items-start p-3 pt-5 sm:p-6">
                    <h4 className="text-2xl font-bold leading-snug">{title}</h4>
                    <p
                      className={`mb-4 mt-1 text-lg leading-7 ${
                        pro ? "text-white/85" : "text-[#55634D]"
                      }`}
                    >
                      {description}
                    </p>
                    <span className="mt-auto flex flex-wrap gap-2 text-base font-bold">
                      <span
                        className={`rounded-full px-4 py-1 ${
                          pro
                            ? "bg-white text-[#276302]"
                            : "bg-[#276302] text-white"
                        }`}
                      >
                        {label}
                      </span>
                      {highlight && (
                        <span className="rounded-full border border-white/60 px-4 py-1">
                          {highlight}
                        </span>
                      )}
                      {freePart && (
                        <span className="rounded-full bg-[#F8C84A] px-4 py-1 text-[#12240A]">
                          {freePart}
                        </span>
                      )}
                    </span>
                  </div>
                </li>
              );
            },
          )}
        </ul>

        <Link
          className="mt-8 inline-flex h-14 items-center gap-2 rounded-xl bg-[#276302] px-7 text-lg font-bold !text-white transition hover:bg-[#1C4A04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-2"
          href="/courses"
        >
          কোর্সের বিস্তারিত দেখুন
          <ArrowRight aria-hidden="true" size={19} />
        </Link>
      </div>
    </section>
  );
}
