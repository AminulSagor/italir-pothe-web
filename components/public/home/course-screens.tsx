import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  CircleCheck,
  Languages,
  Play,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

const chapters = [
  { title: "কোর্স পরিচিতি ও শেখার নির্দেশনা", done: true },
  { title: "অধ্যায় ১: ইতালীয় বর্ণমালা ও ফনেটিক্স", done: true },
  { title: "অধ্যায় ২: অভিবাদন এবং শিষ্টাচার", done: true },
  { title: "অধ্যায় ৩: সংখ্যা গণনা এবং বয়স", done: true },
  { title: "অধ্যায় ৪: বিশেষ্য ও বিশেষণের লিঙ্গ এবং বচন", done: false },
  { title: "অধ্যায় ৫: নির্দিষ্ট ও অনির্দিষ্ট আর্টিকেল", done: false },
];

/** Chapter list of the pro course, drawn from the app. */
export function CourseChapters() {
  return (
    <div className="space-y-2" lang="bn">
      {chapters.map(({ title, done }) => (
        <div
          className="flex items-center gap-2.5 rounded-[1.2rem] bg-white px-3 py-2.5 shadow-sm"
          key={title}
        >
          <span
            className={`grid size-8 shrink-0 place-items-center rounded-full ${
              done
                ? "bg-[#DDEFD3] text-[#276302]"
                : "bg-[#F3F5F1] text-[#55634D]"
            }`}
          >
            {done ? (
              <Check size={15} strokeWidth={3} />
            ) : (
              <Play fill="currentColor" size={11} />
            )}
          </span>
          <span className="min-w-0 flex-1 text-[12px] font-bold leading-[1.5]">
            {title}
          </span>
          <ChevronRight className="shrink-0 text-[#6B7566]" size={14} />
        </div>
      ))}
    </div>
  );
}

function CoursePhone({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div
      aria-label={label}
      className="h-[500px] w-[250px] shrink-0 overflow-hidden rounded-[2.3rem] border-[8px] border-[#0A1405] bg-[#FAFAFA] text-left text-[#1B1F19]"
      role="img"
    >
      <div aria-hidden="true">
        <div className="flex items-center gap-2 px-3 pb-3 pt-5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-[#276302] shadow-sm">
            <ArrowLeft size={15} />
          </span>
          <span className="truncate text-[13px] font-extrabold" lang="bn">
            {title}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

/** The two app screens shown beside the pro course. */
export function CourseScreens() {
  return (
    <div className="flex justify-center gap-4">
      <CoursePhone
        label="Chapter list of the pro course in the app"
        title="ইতালিয়ান ভাষা সহজ পাঠ"
      >
        <div className="px-3">
          <CourseChapters />
        </div>
      </CoursePhone>

      <div className="hidden sm:block">
        <CoursePhone
          label="A lesson in the app, with video, theory, vocabulary and quiz"
          title="ইতালীয় বর্ণমালা ও ফনেটিক্স"
        >
          <div className="relative grid h-[132px] place-items-center bg-[linear-gradient(135deg,#12240A,#2C5E12)] text-white">
            <Image
              alt=""
              className="absolute left-3 top-3 h-4 w-auto"
              height={176}
              src="/images/brand/logo-white-text.webp"
              width={891}
            />
            <span className="grid size-12 place-items-center rounded-full border-2 border-white bg-white/15">
              <Play fill="currentColor" size={18} />
            </span>
            <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
              <span className="block h-full w-2/5 bg-white" />
            </span>
          </div>

          <div className="space-y-2.5 p-3" lang="bn">
            <span className="block text-[14px] font-extrabold leading-snug">
              অধ্যায় ১: ইতালীয় বর্ণমালা ও ফনেটিক্স
            </span>
            <span className="grid grid-cols-2 gap-2.5">
              <span className="rounded-[1.2rem] bg-white p-3 shadow-sm">
                <span className="grid size-9 place-items-center rounded-xl bg-[#CFE4FA] text-[#1766BE]">
                  <BookOpen size={17} />
                </span>
                <span className="mt-2 block text-[12px] font-bold">
                  তত্ত্ব বই
                </span>
              </span>
              <span className="rounded-[1.2rem] bg-white p-3 shadow-sm">
                <span className="grid size-9 place-items-center rounded-xl bg-[#FCE3B4] text-[#A85B00]">
                  <Languages size={17} />
                </span>
                <span className="mt-2 block text-[12px] font-bold">
                  শব্দভান্ডার
                </span>
              </span>
            </span>
            <span className="grid justify-items-center rounded-[1.4rem] bg-white p-3.5 shadow-sm">
              <span className="grid size-10 place-items-center rounded-full bg-[#276302] text-white">
                <CircleCheck size={20} />
              </span>
              <span className="mt-1.5 text-[13px] font-extrabold">কুইজ</span>
              <span className="mt-2 w-full rounded-full bg-[#276302] py-2 text-center text-[12px] font-bold text-white">
                শুরু করুন
              </span>
            </span>
          </div>
        </CoursePhone>
      </div>
    </div>
  );
}
