import {
  BookOpen,
  Gauge,
  GraduationCap,
  Headphones,
  Languages,
  ListChecks,
  NotebookText,
  Target,
} from "lucide-react";

const proParts = [
  {
    title: "থিওরি",
    description: "সহজ বাংলায় গ্রামারের নিয়ম ও ব্যাখ্যা",
    icon: NotebookText,
  },
  {
    title: "ভোকাবুলারি",
    description: "প্রতিটি পাঠের দরকারি শব্দ",
    icon: Languages,
  },
  {
    title: "প্র্যাকটিস হাব",
    description: "শেখা জিনিস বারবার অনুশীলন",
    icon: Target,
  },
  {
    title: "কুইজ",
    description: "কতটা শিখলেন, নিজেই যাচাই করুন",
    icon: ListChecks,
  },
  {
    title: "CILS A2 সিমুলেশন",
    description: "আসল পরীক্ষার আগে পুরো পরীক্ষা",
    icon: GraduationCap,
  },
  {
    title: "CEFR লেভেল টেস্ট",
    description: "নিজের ইতালিয়ান লেভেল জানুন",
    icon: Gauge,
  },
];

export function CoursePreviewSection() {
  return (
    <section className="bg-white py-16 text-[#12240A] sm:py-20" lang="bn">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]">
          এক কোর্সেই সবকিছু
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-[#55634D]">
          কোর্সগুলো আমাদের মোবাইল অ্যাপের মধ্যে আছে।
        </p>

        <article className="mt-9 overflow-hidden rounded-3xl bg-[#1C4A04] text-white">
          <div className="p-7 sm:p-12">
            <div className="flex items-center gap-4">
              <BookOpen aria-hidden="true" size={34} strokeWidth={1.7} />
              <span className="rounded-full bg-white px-5 py-1.5 text-lg font-extrabold text-[#1C4A04]">
                প্রো
              </span>
            </div>
            <h3 className="mt-6 text-3xl font-extrabold leading-[1.35] sm:text-5xl sm:leading-[1.3]">
              ইতালিয়ান ভাষা সহজ পাঠ
            </h3>
            <p className="mt-3 max-w-2xl text-lg leading-8 text-white/80 sm:text-xl">
              A0 থেকে A2 পর্যন্ত আমাদের পূর্ণাঙ্গ কোর্স, CILS A2 পরীক্ষার
              প্রস্তুতিসহ।
            </p>
          </div>

          <ul className="grid gap-px border-t border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
            {proParts.map(({ title, description, icon: Icon }) => (
              <li
                className="flex items-start gap-4 bg-[#1C4A04] px-7 py-6 sm:px-12 sm:py-8 lg:px-10"
                key={title}
              >
                <Icon
                  aria-hidden="true"
                  className="mt-1 shrink-0"
                  size={26}
                  strokeWidth={1.8}
                />
                <span>
                  <span className="block text-xl font-bold">{title}</span>
                  <span className="mt-0.5 block leading-7 text-white/75">
                    {description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="mt-5 flex flex-col gap-4 rounded-3xl bg-[#F3F5F1] p-7 sm:flex-row sm:items-center sm:gap-6 sm:px-12">
          <Headphones
            aria-hidden="true"
            className="shrink-0 text-[#276302]"
            size={32}
            strokeWidth={1.8}
          />
          <div className="flex-1">
            <h3 className="text-xl font-extrabold" lang="en">
              Listening A1–A2
            </h3>
            <p className="mt-1 leading-7 text-[#55634D]">
              থিওরি, ভোকাবুলারি, প্র্যাকটিস হাব ও কুইজসহ। CILS সিমুলেশন ও CEFR
              লেভেল টেস্ট শুধু প্রো কোর্সে।
            </p>
          </div>
          <span className="w-fit rounded-full bg-[#276302] px-5 py-1.5 text-lg font-extrabold text-white">
            ফ্রি
          </span>
        </article>
      </div>
    </section>
  );
}
