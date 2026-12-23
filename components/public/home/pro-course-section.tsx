import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

const included = [
  "ভিডিও ক্লাস",
  "থিওরি",
  "ভোকাবুলারি",
  "কুইজ",
  "CILS A2 সিমুলেশন",
  "CEFR লেভেল টেস্ট",
];

/** Short promotion of the pro course; the courses page has the details. */
export function ProCourseSection() {
  return (
    <section className="bg-white py-16 sm:py-20" lang="bn">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl bg-[#1C4A04] p-7 text-white sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
          <div>
            <span className="inline-block rounded-full bg-white px-5 py-1.5 text-lg font-extrabold text-[#1C4A04]">
              প্রো কোর্স
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]">
              ইতালিয়ান ভাষা সহজ পাঠ
            </h2>
            <p className="mt-3 text-lg leading-8 text-white/80">
              A0 থেকে CILS A2 পর্যন্ত পুরো ইতালিয়ান, সহজ বাংলায়, Italir Pothe
              মোবাইল অ্যাপে।
            </p>
            <Link
              className="mt-7 inline-flex h-14 items-center gap-2 rounded-xl bg-white px-7 text-lg font-bold !text-[#1C4A04] transition hover:bg-[#E9ECE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C4A04]"
              href="/courses"
            >
              কোর্সের বিস্তারিত দেখুন
              <ArrowRight aria-hidden="true" size={19} />
            </Link>
          </div>

          <div>
            <h3 className="text-xl font-bold">প্রো কোর্সে যা যা পাচ্ছেন</h3>
            <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
              {included.map((item) => (
                <li
                  className="flex items-center gap-3 border-t border-white/20 py-4 text-lg font-semibold"
                  key={item}
                >
                  <Check aria-hidden="true" className="shrink-0" size={21} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
