import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { AppHomeScreen } from "@/components/public/home/app-home-screen";
import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import { WhatsAppLink } from "@/components/public/shared/whatsapp-link";

const highlights = [
  "বাংলায় গ্রামার ব্যাখ্যা",
  "A0 থেকে A2",
  "CILS A2 প্রস্তুতি",
];

export function HeroSection() {
  return (
    <section className="overflow-hidden border-b border-[#E4E8E1] bg-white text-[#12240A]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div>
          <p className="mb-4 text-lg font-bold text-[#276302] sm:text-xl">
            One path, one destination
          </p>
          <h1
            className="max-w-3xl text-[2.6rem] font-extrabold leading-[1.25] sm:text-5xl sm:leading-[1.25] lg:text-[3.75rem]"
            lang="bn"
          >
            ইতালিতে কাজ ও জীবনের জন্য, বাংলায় ইতালিয়ান শিখুন
          </h1>
          <p
            className="mt-6 max-w-xl text-lg leading-8 text-[#55634D]"
            lang="bn"
          >
            বাংলা ব্যাখ্যাসহ লেসন, প্রতিদিনের কথা, আপনার পেশার বাক্য আর পরীক্ষার
            অনুশীলন, সব একটি মোবাইল অ্যাপে।
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <DownloadAppButton size="lg" />
            <DownloadAppButton size="lg" store="app-store" />
            <Link
              className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-[#276302] px-7 text-base font-bold !text-white transition hover:bg-[#1C4A04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-2"
              href="/courses"
            >
              <span lang="bn">কোর্স দেখুন</span>
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>

          <WhatsAppLink className="mt-3 w-full justify-center sm:w-auto" />

          <ul
            className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-base font-semibold text-[#34422C]"
            lang="bn"
          >
            {highlights.map((label) => (
              <li className="flex items-center gap-2" key={label}>
                <Check
                  aria-hidden="true"
                  className="text-[#276302]"
                  size={20}
                />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-[#1C4A04] px-6 pt-10 sm:pt-12">
          <AppHomeScreen className="mx-auto max-h-[640px] w-full max-w-[330px] rounded-b-none border-b-0" />
        </div>
      </div>
    </section>
  );
}
