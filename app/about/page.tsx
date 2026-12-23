import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  FileUser,
  Languages,
  MonitorPlay,
  Repeat2,
  Scale,
  Smartphone,
  Sprout,
} from "lucide-react";
import Link from "next/link";

import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import { PageHero } from "@/components/public/shared/page-hero";
import { YouTubeIcon } from "@/components/public/shared/youtube-icon";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

const description =
  "Italir Pothe বাংলাভাষীদের জন্য ইতালিয়ান শেখার প্ল্যাটফর্ম। আমরা কীসে বিশ্বাস করি আর কীভাবে শেখাই, জেনে নিন।";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Italir Pothe", description, url: "/about" },
};

const founders = [
  { name: "Fahid Hasan", role: "Founder", initials: "FH" },
  { name: "Shakil Ahammed", role: "Co-founder", initials: "SA" },
] as const;

const beliefs = [
  {
    title: "অনুশীলন সবচেয়ে বেশি",
    text: "পড়ার চেয়ে বলা, শোনা আর লেখায় বেশি সময় দিলে ভাষা মুখে আসে।",
    icon: Repeat2,
  },
  {
    title: "গ্রামার যতটুকু দরকার",
    text: "অল্প নিয়ম শিখুন, তারপর সেই নিয়ম দিয়ে অনেক বাক্য বানান।",
    icon: Scale,
  },
  {
    title: "শুধু মুখস্থ নয়",
    text: "শব্দ বা বাক্য মুখস্থ করলেই হয় না। বাক্য কীভাবে তৈরি হয়, সেটা বুঝলে নিজের কথা নিজেই বলা যায়।",
    icon: Sprout,
  },
  {
    title: "বাংলায় বুঝুন, ইতালিয়ানে বলুন",
    text: "নিয়ম বুঝবেন মায়ের ভাষায়, অনুশীলন করবেন ইতালিয়ানে।",
    icon: Languages,
  },
  {
    title: "যা কাজে লাগে, তা আগে",
    text: "দোকান, ডাক্তার, অফিস আর কাজের জায়গার কথা আগে শিখুন।",
    icon: BriefcaseBusiness,
  },
] as const;

const offers = [
  {
    title: "মোবাইল অ্যাপ",
    text: "১০টি পেশার ৯,০০০-এর বেশি বাক্য, ফ্রি।",
    icon: Smartphone,
    href: "/app",
  },
  {
    title: "কোর্স",
    text: "ভিডিও ক্লাস, কুইজ আর CILS সিমুলেশন।",
    icon: MonitorPlay,
    href: "/courses",
  },
  {
    title: "বই",
    text: "ইতালিয়ান ভাষা সহজ পাঠ, শূন্য থেকে CILS A2।",
    icon: BookOpen,
    href: "/books",
  },
  {
    title: "Europass CV গাইড",
    text: "ইতালির চাকরির CV, ধাপে ধাপে।",
    icon: FileUser,
    href: "/blog/europass-cv-italy-bangla",
  },
] as const;

export default function AboutPage() {
  return (
    <PublicPageShell>
      <div lang="bn">
        <PageHero
          eyebrow="About Italir Pothe"
          title="One path, one destination"
        />

        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-8">
            <h2 className="text-3xl font-bold leading-[1.35] text-[#12240A] sm:text-4xl">
              আমরা কেন শুরু করেছি
            </h2>
            <div className="space-y-5 text-lg leading-[1.85] text-[#34422C] sm:text-xl sm:leading-[1.8]">
              <p>
                ইতালিতে আসার আগে অনেকেই ভাবেন, ইংরেজি জানলেই চলবে, কিংবা অল্প
                একটু ইতালিয়ান হলেই হবে। দুঃখজনক হলেও সত্য, বাস্তবটা আলাদা।
              </p>
              <p>
                কয়েক দিনের জন্য বেড়াতে এলে হয়তো কোনোভাবে চলে যায়। কিন্তু
                এখানে থাকতে, ভালো কাজ খুঁজতে আর প্রতিদিনের দরকার মেটাতে
                ইতালিয়ান ভাষার বিকল্প নেই। ট্রেনের টিকিট কাটা হোক বা পুলিশ
                স্টেশনে কথা বলা, ভাষা না জানলে সহজ কাজও কঠিন হয়ে যায়।
              </p>
              <p>
                এই ভাষার কারণেই আমাদের অনেকে পিছিয়ে থাকেন, আর প্রতিদিনের জীবনটা
                কঠিন হয়ে ওঠে।
              </p>
              <p className="font-bold text-[#12240A]">
                সেই পথটা সহজ করতেই Italir Pothe।
              </p>

              <div className="pt-8">
                <h3 className="text-2xl font-bold leading-[1.4] text-[#12240A]">
                  যাঁরা শুরু করেছেন
                </h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2" lang="en">
                  {founders.map(({ name, role, initials }) => (
                    <li
                      className="flex items-center gap-4 rounded-[1.5rem] border border-[#E4E8E1] p-5"
                      key={name}
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-16 shrink-0 place-items-center rounded-full bg-[#276302] text-xl font-bold text-white"
                      >
                        {initials}
                      </span>
                      <span className="leading-snug">
                        <span className="block text-xl font-bold text-[#12240A]">
                          {name}
                        </span>
                        <span className="mt-1 block text-base text-[#55634D]">
                          {role}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F3F5F1] py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-16 lg:px-8">
            <p
              aria-hidden="true"
              className="text-[5.5rem] font-extrabold leading-none tracking-tight text-[#276302] sm:text-[9rem] lg:text-[11rem]"
            >
              ১০,০০০
            </p>
            <div>
              <h2 className="text-xl font-bold text-[#276302]">
                আমাদের স্বপ্ন
              </h2>
              <p className="mt-2 max-w-xl text-balance text-3xl font-bold leading-[1.4] text-[#12240A] sm:text-4xl sm:leading-[1.35]">
                অন্তত ১০,০০০ মানুষ আমাদের সাথে ইতালিয়ান শিখবে।
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#12240A] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold leading-[1.35] sm:text-4xl">
              আমরা কীসে বিশ্বাস করি
            </h2>
            <ol className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {beliefs.map(({ title, text, icon: Icon }) => (
                <li className="border-t border-white/20 pt-6" key={title}>
                  <Icon
                    aria-hidden="true"
                    className="text-[#F8C84A]"
                    size={30}
                  />
                  <h3 className="mt-4 text-xl font-bold leading-[1.45] sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-2 text-lg leading-[1.75] text-white/80">
                    {text}
                  </p>
                </li>
              ))}
              <li className="flex border-t border-white/20 pt-6">
                <Link
                  className="group inline-flex items-center gap-2 self-start text-lg font-bold !text-[#F8C84A] underline-offset-4 hover:underline"
                  href="/blog/best-platform-learn-italian-bangladeshi"
                >
                  কীভাবে শেখার পথ বাছবেন, পড়ুন
                  <ArrowRight aria-hidden="true" size={20} />
                </Link>
              </li>
            </ol>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold leading-[1.35] text-[#12240A] sm:text-4xl">
              আপনার জন্য যা আছে
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {offers.map(({ title, text, icon: Icon, href }) => (
                <li key={title}>
                  <Link
                    className="group flex h-full flex-col rounded-[1.75rem] border border-[#E4E8E1] bg-white p-6 transition hover:bg-[#F3F5F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#276302]/40"
                    href={href}
                  >
                    <Icon
                      aria-hidden="true"
                      className="text-[#276302]"
                      size={30}
                    />
                    <span className="mt-5 text-xl font-bold text-[#12240A]">
                      {title}
                    </span>
                    <span className="mt-2 flex-1 text-lg leading-[1.7] text-[#55634D]">
                      {text}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-5 text-[#276302] transition group-hover:translate-x-1"
                      size={22}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-12 flex flex-col gap-7 rounded-[1.75rem] bg-[#1C4A04] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-bold leading-[1.4] sm:text-3xl">
                  আজ থেকেই শুরু করুন, ফ্রিতে
                </h2>
                <p className="mt-2 text-lg leading-8 text-white/85">
                  অ্যাপ ডাউনলোড করুন, অথবা YouTube-এ A0 থেকে A1 ফ্রি কোর্স
                  দেখুন।
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <DownloadAppButton size="lg" />
                <DownloadAppButton size="lg" store="app-store" />
                <a
                  className="inline-flex h-14 items-center gap-2.5 rounded-xl bg-white px-5 text-lg font-bold !text-[#12240A] transition hover:bg-[#F3F5F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
                  href={PUBLIC_SITE_CONFIG.youtubeCourseUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <YouTubeIcon className="size-6 text-[#E11D1D]" />
                  ফ্রি কোর্স
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PublicPageShell>
  );
}
