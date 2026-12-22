import { BookOpen, Headphones, Mic, type LucideIcon } from "lucide-react";

interface Course {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Colour of the icon square. */
  color: string;
  tag: "PRO" | "FREE";
  /** What comes with the course, shown in small under it. */
  extras?: string[];
}

const courses: Course[] = [
  {
    title: "ইতালিয়ান ভাষা সহজ পাঠ",
    description: "A0 থেকে A2 পর্যন্ত আমাদের পূর্ণাঙ্গ কোর্স।",
    icon: BookOpen,
    color: "bg-[#276302]",
    tag: "PRO",
    extras: [
      "থিওরি",
      "ভোকাবুলারি",
      "প্র্যাকটিস হাব",
      "কুইজ",
      "CILS A2 সিমুলেশন",
      "CEFR লেভেল টেস্ট",
    ],
  },
  {
    title: "Listening A1–A2",
    description: "ইতালিয়ান শোনা ও বোঝার কোর্স।",
    icon: Headphones,
    color: "bg-[#9D1F63]",
    tag: "FREE",
  },
  {
    title: "Speaking CILS A2",
    description: "CILS A2 পরীক্ষার জন্য ইতালিয়ান বলার কোর্স।",
    icon: Mic,
    color: "bg-[#0B4A86]",
    tag: "FREE",
  },
];

const tagColors = {
  PRO: "bg-[#5B3AB0]",
  FREE: "bg-[#276302]",
};

export function CoursePreviewSection() {
  return (
    <section className="bg-white py-14 text-[#12240A] sm:py-20" lang="bn">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold leading-[1.35] sm:text-5xl sm:leading-[1.25]">
          মোবাইল অ্যাপের রেকর্ডেড কোর্স
        </h2>
        <p className="mt-2 text-lg leading-8 text-[#55634D]">
          Italir Pothe অ্যাপে এখন যে কোর্সগুলো আছে।
        </p>

        <ul className="mt-8 grid gap-4">
          {courses.map(
            ({ title, description, icon: Icon, color, tag, extras }) => (
              <li className="rounded-3xl bg-[#F3F5F1] p-4 sm:p-6" key={title}>
                <div className="flex items-center gap-4 sm:gap-6">
                  <span
                    className={`grid size-12 shrink-0 place-items-center rounded-2xl text-white sm:size-16 ${color}`}
                  >
                    <Icon
                      aria-hidden="true"
                      className="size-6 sm:size-8"
                      strokeWidth={1.8}
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-bold leading-snug sm:text-2xl">
                      {title}
                    </h3>
                    <p className="mt-0.5 leading-6 text-[#55634D] sm:text-lg sm:leading-7">
                      {description}
                    </p>
                  </div>
                  <span
                    className={`w-[4.5rem] shrink-0 rounded-full py-1.5 text-center text-sm font-extrabold tracking-wide text-white sm:w-24 sm:text-lg ${tagColors[tag]}`}
                    lang="en"
                  >
                    {tag}
                  </span>
                </div>
                {extras && (
                  <ul className="mt-4 flex flex-wrap gap-2 sm:ml-[5.5rem]">
                    {extras.map((extra) => (
                      <li
                        className="rounded-full bg-white px-3.5 py-1 text-[15px] font-medium text-[#34422C]"
                        key={extra}
                      >
                        {extra}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
