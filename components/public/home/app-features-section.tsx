import type { ComponentType, CSSProperties } from "react";

import {
  CareerVisual,
  CourseVisual,
  CvVisual,
  ExamVisual,
  LevelVisual,
  ListeningVisual,
  PlayVisual,
  SurvivalVisual,
  VerbsVisual,
} from "@/components/public/home/feature-visuals";

type Label = "ফ্রি" | "প্রো" | "শীঘ্রই আসছে";

interface AppFeature {
  title: string;
  description: string;
  visual: ComponentType;
  label: Label;
  /** Colour of the picture and of the highlight around the card. */
  tone: string;
}

const features: AppFeature[] = [
  {
    title: "ইতালিয়ান ভাষা সহজ পাঠ",
    description: "A0 থেকে A2 পর্যন্ত আমাদের পূর্ণাঙ্গ কোর্স।",
    visual: CourseVisual,
    tone: "#276302",
    label: "প্রো",
  },
  {
    title: "CV Builder",
    description: "নিজের Europass CV নিজেই তৈরি করুন।",
    visual: CvVisual,
    tone: "#0B4A86",
    label: "ফ্রি",
  },
  {
    title: "Career Tracks",
    description: "১০টি পেশার ৯০০০+ কাজের বাক্য।",
    visual: CareerVisual,
    tone: "#2A5BB0",
    label: "ফ্রি",
  },
  {
    title: "Important Verbs",
    description: "২০০০+ ইতালিয়ান ভার্ব, সব রূপ ও বাংলা অর্থসহ।",
    visual: VerbsVisual,
    tone: "#0F6B55",
    label: "ফ্রি",
  },
  {
    title: "Survival Italian",
    description: "প্রতিদিনের জরুরি পরিস্থিতির ইতালিয়ান, PDF গাইডসহ।",
    visual: SurvivalVisual,
    tone: "#B0540A",
    label: "ফ্রি",
  },
  {
    title: "Listening A1\u2060–\u2060A2",
    description: "ইতালিয়ান শোনা ও বোঝার কোর্স।",
    visual: ListeningVisual,
    tone: "#9D1F63",
    label: "ফ্রি",
  },
  {
    title: "CILS A2 Simulation",
    description: "আসল পরীক্ষার আগে পুরো পরীক্ষার অনুশীলন।",
    visual: ExamVisual,
    tone: "#A5341C",
    label: "প্রো",
  },
  {
    title: "CEFR Level Test",
    description: "নিজের ইতালিয়ান লেভেল জানুন।",
    visual: LevelVisual,
    tone: "#5B3AB0",
    label: "প্রো",
  },
  {
    title: "Play & Learn",
    description: "কুইজ আর গেম খেলতে খেলতে শিখুন।",
    visual: PlayVisual,
    tone: "#4C6B10",
    label: "শীঘ্রই আসছে",
  },
];

const labelStyles: Record<Label, string> = {
  ফ্রি: "bg-[#276302] text-white",
  প্রো: "bg-[#12240A] text-white",
  "শীঘ্রই আসছে": "bg-[#E9ECE6] text-[#55634D]",
};

export function AppFeaturesSection() {
  return (
    <section className="bg-[#F3F5F1] py-16 text-[#12240A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" lang="bn">
        <h2 className="text-4xl font-bold leading-[1.3] sm:text-6xl sm:leading-[1.2]">
          এক অ্যাপেই সবকিছু
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-[#55634D] sm:text-xl">
          ভাষা শেখা, কাজের প্রস্তুতি, CV আর পরীক্ষা, সব Italir Pothe অ্যাপে।
        </p>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {features.map(
            ({ title, description, visual: Visual, label, tone }, index) => (
              <li
                className="app-feature-card flex flex-col rounded-[1.5rem] bg-white p-2 first:col-span-2 sm:rounded-[1.75rem] sm:p-2.5 lg:first:col-span-1"
                key={title}
                style={
                  {
                    "--tone": tone,
                    animationDelay: `${index * 2}s`,
                  } as CSSProperties
                }
              >
                <div
                  aria-hidden="true"
                  className="grid h-32 place-items-center overflow-hidden rounded-[1.1rem] bg-[color-mix(in_srgb,var(--tone)_9%,white)] px-3 sm:h-44 sm:rounded-[1.3rem]"
                >
                  <Visual />
                </div>
                <div className="flex flex-1 flex-col items-start p-2.5 pt-4 sm:p-4 sm:pt-5">
                  <h3 className="text-lg font-bold leading-snug sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mb-4 mt-1 text-[15px] leading-6 text-[#55634D] sm:text-lg sm:leading-7">
                    {description}
                  </p>
                  <span
                    className={`mt-auto rounded-full px-4 py-1 text-base font-bold ${labelStyles[label]}`}
                  >
                    {label}
                  </span>
                </div>
              </li>
            ),
          )}
        </ul>
        <p className="mt-6 text-sm text-[#55634D]">
          ফ্রি অংশে মাঝে মাঝে ছোট বিজ্ঞাপন আসতে পারে।
        </p>
      </div>
    </section>
  );
}
