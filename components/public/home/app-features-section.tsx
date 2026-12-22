import {
  BookA,
  BookOpen,
  BriefcaseBusiness,
  FileUser,
  Gauge,
  GraduationCap,
  Headphones,
  LifeBuoy,
  Route,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";

type Label = "ফ্রি" | "প্রো" | "শীঘ্রই আসছে";

interface AppFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  label: Label;
  /** Colour of the icon and of the highlight around the card. */
  tone: string;
}

const features: AppFeature[] = [
  {
    title: "CV Builder",
    description: "নিজের Europass CV নিজেই বানান, ৭টি ডিজাইন থেকে।",
    icon: FileUser,
    tone: "#0E6BA8",
    label: "ফ্রি",
  },
  {
    title: "Career Tracks",
    description: "১০টি পেশার ৯০০০+ কাজের বাক্য।",
    icon: BriefcaseBusiness,
    tone: "#1F7AEA",
    label: "ফ্রি",
  },
  {
    title: "Important Verbs",
    description: "২০০০+ ইতালিয়ান ভার্ব, সব রূপ ও বাংলা অর্থসহ।",
    icon: BookA,
    tone: "#0F8A68",
    label: "ফ্রি",
  },
  {
    title: "Survival Italian",
    description: "প্রতিদিনের জরুরি পরিস্থিতির ইতালিয়ান, PDF গাইডসহ।",
    icon: LifeBuoy,
    tone: "#D96F00",
    label: "ফ্রি",
  },
  {
    title: "Listening A1–A2",
    description: "ইতালিয়ান শোনা ও বোঝার কোর্স।",
    icon: Headphones,
    tone: "#C2257A",
    label: "ফ্রি",
  },
  {
    title: "ইতালিয়ান ভাষা সহজ পাঠ",
    description: "A0 থেকে A2 পর্যন্ত আমাদের পূর্ণাঙ্গ কোর্স।",
    icon: BookOpen,
    tone: "#276302",
    label: "প্রো",
  },
  {
    title: "CILS A2 Simulation",
    description: "আসল পরীক্ষার আগে পুরো পরীক্ষার অনুশীলন।",
    icon: GraduationCap,
    tone: "#DB4325",
    label: "প্রো",
  },
  {
    title: "CEFR Level Test",
    description: "নিজের ইতালিয়ান লেভেল জানুন।",
    icon: Gauge,
    tone: "#8242E8",
    label: "প্রো",
  },
  {
    title: "Play & Learn",
    description: "কুইজ আর গেম খেলতে খেলতে শিখুন।",
    icon: Route,
    tone: "#5B7F12",
    label: "শীঘ্রই আসছে",
  },
];

const labelStyles: Record<Label, string> = {
  ফ্রি: "bg-[#276302] text-white",
  প্রো: "border-2 border-[#12240A] text-[#12240A]",
  "শীঘ্রই আসছে": "border border-[#CDD4C8] text-[#55634D]",
};

export function AppFeaturesSection() {
  return (
    <section className="bg-[#F3F5F1] py-16 text-[#12240A] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" lang="bn">
        <h2 className="text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]">
          এক অ্যাপেই সবকিছু
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-[#55634D]">
          ভাষা শেখা, কাজের প্রস্তুতি, CV আর পরীক্ষা, সব Italir Pothe অ্যাপে।
        </p>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(
            ({ title, description, icon: Icon, label, tone }, index) => (
              <li
                className="app-feature-card rounded-2xl bg-white p-6"
                key={title}
                style={
                  {
                    "--tone": tone,
                    animationDelay: `${index * 2}s`,
                  } as CSSProperties
                }
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-14 place-items-center rounded-2xl bg-[var(--tone)] text-white">
                    <Icon aria-hidden="true" size={28} strokeWidth={1.9} />
                  </span>
                  <span
                    className={`rounded-full px-4 py-1 text-base font-extrabold ${labelStyles[label]}`}
                  >
                    {label}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-extrabold leading-snug">
                  {title}
                </h3>
                <p className="mt-1 leading-7 text-[#55634D]">{description}</p>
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
