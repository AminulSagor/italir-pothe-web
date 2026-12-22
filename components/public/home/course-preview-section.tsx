import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Headphones,
  Languages,
  ListChecks,
  NotebookText,
  Target,
} from "lucide-react";

const courses = [
  {
    title: "ইতালিয়ান ভাষা সহজ পাঠ",
    lang: "bn",
    level: "A0–A2",
    description: "A0 থেকে A2 স্তর পর্যন্ত পূর্ণাঙ্গ বাংলা নির্দেশিকা",
    icon: BookOpen,
  },
  {
    title: "Listening A1–A2",
    lang: "en",
    level: "A1–A2",
    description: "ইতালিয়ান শুনুন, বুঝুন এবং লিসেনিং দক্ষতা উন্নত করুন।",
    icon: Headphones,
  },
];

const courseParts = [
  { label: "Theory", bangla: "নিয়ম ও ব্যাখ্যা", icon: NotebookText },
  { label: "Vocabulary", bangla: "শব্দভাণ্ডার", icon: Languages },
  { label: "Practice hub", bangla: "অনুশীলন", icon: Target },
  { label: "Quizzes", bangla: "কুইজ", icon: ListChecks },
];

interface CoursePreviewSectionProps {
  /** Turn off on the courses page itself. */
  showLink?: boolean;
}

export function CoursePreviewSection({
  showLink = true,
}: CoursePreviewSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              className="text-3xl font-extrabold leading-[1.35] text-[#12240A] sm:text-[2.75rem] sm:leading-[1.3]"
              lang="bn"
            >
              এক কোর্সেই সবকিছু
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-[#55634D]">
              Read the theory, learn the words, practise and test yourself with
              quizzes, all inside the app.
            </p>
          </div>
          {showLink && (
            <Link
              className="inline-flex w-fit items-center gap-2 font-bold !text-[#276302] underline-offset-4 hover:underline"
              href="/courses"
            >
              See all course details
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          )}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {courses.map(({ title, lang, level, description, icon: Icon }) => (
            <article
              className="rounded-3xl bg-[#1C4A04] p-7 text-white sm:p-9"
              key={title}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-white/15">
                  <Icon aria-hidden="true" size={23} />
                </span>
                <span className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#1C4A04]">
                  {level}
                </span>
              </div>
              <h3
                className="mt-7 text-2xl font-extrabold leading-[1.4] sm:text-[1.75rem]"
                lang={lang}
              >
                {title}
              </h3>
              <p className="mt-2 leading-7 text-white/80" lang="bn">
                {description}
              </p>
            </article>
          ))}
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {courseParts.map(({ label, bangla, icon: Icon }) => (
            <li className="rounded-2xl bg-[#F3F5F1] p-5" key={label}>
              <Icon aria-hidden="true" className="text-[#276302]" size={26} />
              <span className="mt-4 block text-lg font-extrabold text-[#12240A]">
                {label}
              </span>
              <span className="block text-[#55634D]" lang="bn">
                {bangla}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
