import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  Check,
  Clock,
  Repeat,
  Wallet,
} from "lucide-react";

import { WhatsAppIcon } from "@/components/public/shared/whatsapp-link";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";
import { getLiveCourses } from "@/service/public-site/live-courses.service";
import type { LiveCourse } from "@/types/public-site/live-course.type";

const messageUrl = (topic: string) =>
  `${PUBLIC_SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(
    `আসসালামু আলাইকুম, আমি ${topic} সম্পর্কে জানতে চাই।`,
  )}`;

/** The facts of one batch; empty ones are left out on the page. */
const factsOf = (course: LiveCourse) => [
  { label: "ভর্তি শুরু", value: course.enrolFrom, icon: CalendarDays },
  { label: "ভর্তির শেষ", value: course.enrolUntil, icon: CalendarClock },
  { label: "ক্লাস শুরু", value: course.startDate, icon: CalendarDays },
  { label: "দিন", value: course.days, icon: Repeat },
  { label: "সময়", value: course.time, icon: Clock },
  { label: "ফি", value: course.fee, icon: Wallet },
];

interface LiveCoursesProps {
  className?: string;
  /** Invite people to ask about the recorded courses too. */
  withRecorded?: boolean;
}

/** The live batches from the Google Sheet, or an invitation to write. */
export async function LiveCourses({
  className = "",
  withRecorded = false,
}: LiveCoursesProps) {
  const courses = await getLiveCourses();
  const topic = withRecorded ? "লাইভ কোর্স ও রেকর্ডেড কোর্স" : "লাইভ কোর্স";

  return (
    <div
      className={`relative overflow-hidden rounded-[1.75rem] bg-[#12304F] p-6 text-white sm:p-9 ${className}`}
      lang="bn"
    >
      <span aria-hidden="true" className="notice-shine opacity-25" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span
            className="inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-1 text-base font-extrabold tracking-wide text-[#B3261E]"
            lang="en"
          >
            <span aria-hidden="true" className="live-dot" />
            LIVE
          </span>
          <h3 className="mt-4 text-3xl font-bold leading-[1.35] sm:text-4xl">
            লাইভ কোর্স
          </h3>
          <p className="mt-1 max-w-xl text-balance text-lg leading-8 text-white/85">
            শিক্ষকের সাথে সরাসরি ক্লাস।{" "}
            {courses.length > 0
              ? "নিজের সুবিধামতো ব্যাচ বেছে নিন।"
              : "নতুন ব্যাচ শীঘ্রই আসছে, তারিখ জানতে মেসেজ করুন।"}
          </p>
        </div>
        <a
          className="flex min-h-16 items-center gap-4 rounded-2xl bg-[#F8C84A] px-5 py-3 text-lg font-bold leading-snug sm:self-start lg:max-w-md lg:self-center !text-[#12240A] transition hover:bg-[#F3BC2E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          href={messageUrl(topic)}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-[#12240A] text-white">
            <span aria-hidden="true" className="notice-ring" />
            <WhatsAppIcon size={24} />
          </span>
          <span className="min-w-0 flex-1 text-balance">
            {topic} সম্পর্কে জানতে হোয়াটসঅ্যাপ করুন
          </span>
          <ArrowRight
            aria-hidden="true"
            className="notice-arrow shrink-0"
            size={24}
          />
        </a>
      </div>

      {courses.length > 0 && (
        <ul className="relative mt-7 grid gap-3 lg:grid-cols-2">
          {courses.map((course, index) => (
            <li
              className="flex flex-col items-stretch rounded-[1.3rem] bg-white p-5 text-[#12240A] sm:p-6"
              key={`${course.name}-${index}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                <h4 className="min-w-0 break-words text-xl font-bold leading-snug sm:text-2xl">
                  {course.name}
                </h4>
                {course.status && (
                  <span className="rounded-full bg-[#DCE8F5] px-3.5 py-1 text-base font-bold text-[#12304F]">
                    {course.status}
                  </span>
                )}
              </div>
              {course.subtitle && (
                <p className="mt-1 break-words text-lg font-semibold leading-7 text-[#12304F]">
                  {course.subtitle}
                </p>
              )}
              {course.details && (
                <p className="mt-2 break-words text-lg leading-7 text-[#55634D]">
                  {course.details}
                </p>
              )}
              <dl className="mt-4 grid gap-2.5 text-lg leading-7">
                {factsOf(course)
                  .filter(({ value }) => value)
                  .map(({ label, value, icon: Icon }) => (
                    <div
                      className="grid grid-cols-[1.25rem_6.5rem_1fr] items-start gap-x-3"
                      key={label}
                    >
                      <Icon
                        aria-hidden="true"
                        className="mt-1 text-[#12304F]"
                        size={20}
                      />
                      <dt className="text-[#55634D]">{label}</dt>
                      <dd className="min-w-0 break-words font-bold">{value}</dd>
                    </div>
                  ))}
              </dl>
              {course.includes.length > 0 && (
                <>
                  <p className="mt-5 text-lg font-bold">যা যা থাকছে</p>
                  <ul className="mt-2 grid gap-x-5 gap-y-1.5 text-lg leading-7 sm:grid-cols-2">
                    {course.includes.map((item, itemIndex) => (
                      <li className="flex items-start gap-2.5" key={itemIndex}>
                        <Check
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[#276302]"
                          size={20}
                          strokeWidth={3}
                        />
                        <span className="min-w-0 break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <a
                className="mt-auto inline-block pt-5 text-lg font-bold !text-[#12304F] underline underline-offset-4 hover:no-underline"
                href={messageUrl(`লাইভ কোর্স (${course.name})`)}
                rel="noopener noreferrer"
                target="_blank"
              >
                এই ব্যাচ নিয়ে মেসেজ করুন
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
