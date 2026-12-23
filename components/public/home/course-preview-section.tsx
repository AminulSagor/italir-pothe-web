import { Check, X } from "lucide-react";
import type { ComponentType, CSSProperties } from "react";

import {
  CourseVisual,
  ListeningVisual,
  SpeakingVisual,
} from "@/components/public/home/feature-visuals";
import { LiveCourses } from "@/components/public/shared/live-courses";
import { WhatsAppBanner } from "@/components/public/shared/whatsapp-banner";

/** Everything a course can have. Each course shows the full list. */
const parts = [
  "ভিডিও ক্লাস",
  "থিওরি",
  "ভোকাবুলারি",
  "কুইজ",
  "CILS A2 সিমুলেশন",
  "CEFR লেভেল টেস্ট",
] as const;

type Part = (typeof parts)[number];

interface Course {
  title: string;
  description: string;
  visual: ComponentType;
  tag: "PRO" | "FREE";
  included: readonly Part[];
  /** How many of the first videos are free in a paid course. */
  freeVideos?: string;
}

const courses: Course[] = [
  {
    title: "ইতালিয়ান ভাষা সহজ পাঠ",
    description: "A0 থেকে CILS A2, পূর্ণাঙ্গ কোর্স",
    visual: CourseVisual,
    tag: "PRO",
    included: parts,
    freeVideos: "প্রথম ৪টি ভিডিও ফ্রি",
  },
  {
    title: "Listening A1–A2",
    description: "ইতালিয়ান শোনা ও বোঝা",
    visual: ListeningVisual,
    tag: "FREE",
    included: ["ভিডিও ক্লাস", "থিওরি", "ভোকাবুলারি", "কুইজ"],
  },
  {
    title: "Speaking CILS A2",
    description: "পরীক্ষার জন্য ইতালিয়ান বলা",
    visual: SpeakingVisual,
    tag: "FREE",
    included: ["ভিডিও ক্লাস", "থিওরি", "ভোকাবুলারি"],
  },
];

/** The pro card is green and the free cards are white; the rest is the same. */
const cardStyles = {
  PRO: {
    card: "bg-[#276302] text-white",
    muted: "text-white/85",
    tag: "bg-white text-[#276302]",
    line: "border-white/25",
    check: "bg-white text-[#276302]",
  },
  FREE: {
    card: "bg-white text-[#12240A]",
    muted: "text-[#55634D]",
    tag: "bg-[#276302] text-white",
    line: "border-[#E4E8E1]",
    check: "bg-[#276302] text-white",
  },
};

export function CoursePreviewSection() {
  return (
    <section className="bg-[#F3F5F1] pb-16 text-[#12240A] sm:pb-24" lang="bn">
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <WhatsAppBanner className="mb-5" />
        <LiveCourses className="mb-14 sm:mb-20" />
        <h2 className="text-4xl font-bold leading-[1.3] sm:text-6xl sm:leading-[1.2]">
          মোবাইল অ্যাপের রেকর্ডেড কোর্স
        </h2>
        <p className="mt-3 text-lg leading-8 text-[#55634D] sm:text-xl">
          Italir Pothe অ্যাপে এখন যে কোর্সগুলো আছে।
        </p>

        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          {courses.map(
            ({
              title,
              description,
              visual: Visual,
              tag,
              included,
              freeVideos,
            }) => {
              const style = cardStyles[tag];

              return (
                <li
                  className={`rounded-[1.75rem] p-2.5 ${style.card}`}
                  key={title}
                  style={{ "--tone": "#276302" } as CSSProperties}
                >
                  <div
                    aria-hidden="true"
                    className="grid h-40 place-items-center overflow-hidden rounded-[1.3rem] bg-[#EAF0E7] px-3 text-[#12240A] sm:h-44"
                  >
                    <Visual />
                  </div>

                  <div className="p-4 pt-6 sm:p-5 sm:pt-6">
                    <span
                      className={`inline-block rounded-full px-5 py-1 text-base font-extrabold tracking-wide ${style.tag}`}
                      lang="en"
                    >
                      {tag}
                    </span>
                    <h3 className="mt-4 text-2xl font-bold leading-snug sm:text-[1.7rem]">
                      {title}
                    </h3>
                    <p className={`mt-1 text-lg leading-7 ${style.muted}`}>
                      {description}
                    </p>

                    <ul className="mt-5">
                      {parts.map((part) => {
                        const has = included.includes(part);

                        return (
                          <li
                            className={`flex items-center gap-3 border-t py-3 text-lg font-medium ${style.line}`}
                            key={part}
                          >
                            <span
                              aria-hidden="true"
                              className={`grid size-6 shrink-0 place-items-center rounded-full ${
                                has
                                  ? style.check
                                  : "bg-[#E9ECE6] text-[#6B7566]"
                              }`}
                            >
                              {has ? (
                                <Check size={15} strokeWidth={3} />
                              ) : (
                                <X size={14} strokeWidth={3} />
                              )}
                            </span>
                            {has ? (
                              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                {part}
                                {freeVideos && part === "ভিডিও ক্লাস" && (
                                  <span className="rounded-full bg-[#F8C84A] px-3 py-0.5 text-base font-bold text-[#12240A]">
                                    {freeVideos}
                                  </span>
                                )}
                              </span>
                            ) : (
                              <>
                                <s className="text-[#6B7566]">{part}</s>
                                <span className="sr-only">নেই</span>
                              </>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              );
            },
          )}
        </ul>
      </div>
    </section>
  );
}
