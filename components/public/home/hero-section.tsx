import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { PhoneFrame } from "@/components/public/home/phone-frame";
import { DownloadAppButton } from "@/components/public/shared/download-app-button";

const highlights = [
  "বাংলায় গ্রামার ব্যাখ্যা",
  "A0 থেকে A2",
  "যাচাইযোগ্য সার্টিফিকেট",
];

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-[#1C4A04] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pt-16">
        <div className="lg:pb-16">
          <p className="mb-4 text-lg font-bold text-[#84FA42] sm:text-xl">
            One path, one destination
          </p>
          <h1
            className="max-w-3xl text-[2.6rem] font-extrabold leading-[1.25] sm:text-6xl sm:leading-[1.2] lg:text-[4.25rem]"
            lang="bn"
          >
            গ্রামারসহ সহজভাবে{" "}
            <span className="text-[#84FA42]">ইতালিয়ান ভাষা</span> শিখুন
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#DCEBD2]">
            Learn Italian with explanations in Bangla: lessons, everyday
            phrases, sentences for your job and verified certificates, all in
            one app.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <DownloadAppButton size="lg" />
            <DownloadAppButton size="lg" store="app-store" />
            <Link
              className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-[#84FA42] px-7 text-base font-bold !text-[#12300A] transition hover:bg-[#9BFF62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C4A04]"
              href="/courses"
            >
              Explore Courses
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>

          <ul
            className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold text-[#EAF6E2]"
            lang="bn"
          >
            {highlights.map((label) => (
              <li className="flex items-center gap-2" key={label}>
                <Check aria-hidden="true" className="text-[#84FA42]" size={20} />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <PhoneFrame
          alt="Italir Pothe app: courses with Bangla descriptions and skill builders"
          className="mx-auto w-[290px] rounded-b-none border-b-0 shadow-[0_0_80px_rgba(0,0,0,0.35)] sm:w-[340px] lg:self-end"
          height={1104}
          priority
          src="/images/app/courses.webp"
        />
      </div>
    </section>
  );
}
