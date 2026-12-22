import type { Metadata } from "next";
import {
  ArrowUpRight,
  BookOpenText,
  Compass,
  GraduationCap,
  HeartHandshake,
  UsersRound,
} from "lucide-react";

import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import { PageHero } from "@/components/public/shared/page-hero";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";
import { YouTubeIcon } from "@/components/public/shared/youtube-icon";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Learn about Italir Pothe and its practical approach to Italian language and career learning.",
};

const values = [
  {
    title: "Practical learning",
    description: "বাস্তব জীবনে কাজে লাগে এমন ভাষা ও দক্ষতা শেখা।",
    icon: Compass,
  },
  {
    title: "Clear guidance",
    description: "কঠিন বিষয় ধাপে ধাপে সহজ করে শেখা।",
    icon: BookOpenText,
  },
  {
    title: "Measurable progress",
    description: "অনুশীলন ও পরীক্ষা দিয়ে নিজের অগ্রগতি দেখা।",
    icon: GraduationCap,
  },
  {
    title: "Learner support",
    description: "সহজ, উৎসাহ দেয় এবং কাজে লাগে এমনভাবে শেখা।",
    icon: HeartHandshake,
  },
] as const;

const communityLinks = [
  {
    title: "YouTube Channel",
    description: "ইতালিয়ান লেসন, শেখার পরামর্শ ও দরকারি ভিডিও দেখুন।",
    href: PUBLIC_SITE_CONFIG.youtubeUrl,
    linkLabel: "Visit YouTube Channel",
    icon: YouTubeIcon,
  },
  {
    title: "Join our learning community",
    description:
      "অন্য শিক্ষার্থীদের সঙ্গে যুক্ত হন, প্রশ্ন করুন এবং সাহায্য পান।",
    href: PUBLIC_SITE_CONFIG.facebookGroupUrl,
    linkLabel: "Join Facebook Group",
    icon: UsersRound,
  },
] as const;

export default function AboutPage() {
  return (
    <PublicPageShell>
      <PageHero
        description="বাংলাভাষীদের জন্য ইতালিয়ান শেখা সহজ, ব্যবহারিক এবং জীবন ও কাজের সঙ্গে যুক্ত করতেই Italir Pothe।"
        eyebrow="About Italir Pothe"
        title="A clearer path to language confidence"
      />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#276302]">
              Our purpose
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-[#12240A] sm:text-4xl">
              Help learners move from understanding to confident action
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#55634D]" lang="bn">
              ইতালিয়ান কোর্স, প্রতিদিনের ভাষার অনুশীলন, কাজের প্রস্তুতি, CV
              তৈরি, লাইভ ওয়েবিনার ও পরীক্ষা, সব Italir Pothe-তে একসঙ্গে।
            </p>

            <p className="mt-4 leading-8 text-[#55634D]" lang="bn">
              অ্যাপের পাশাপাশি আছে ছাপা বই, যাতে নিয়মিত পড়া আরও সহজ হয়।
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <DownloadAppButton size="lg" />
              <DownloadAppButton store="app-store" size="lg" />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {values.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-[1.75rem] border border-[#E4E8E1] bg-[#FFFFFF] p-6"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-[#E9ECE6] text-[#276302]">
                  <Icon aria-hidden="true" size={23} />
                </span>

                <h3 className="mt-5 text-xl font-black tracking-[-0.03em] text-[#12240A]">
                  {title}
                </h3>

                <p className="mt-3 leading-7 text-[#55634D]" lang="bn">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F5F1] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#276302]">
              Our community
            </p>

            <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-[#12240A] sm:text-4xl">
              Learn together and stay connected
            </h2>

            <p className="mt-5 text-lg leading-8 text-[#55634D]" lang="bn">
              নতুন খবরের জন্য আমাদের পেজ ফলো করুন, আর অন্য শিক্ষার্থীদের সঙ্গে
              যুক্ত হতে Facebook গ্রুপে যোগ দিন।
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-2">
            {communityLinks.map(
              ({ title, description, href, linkLabel, icon: Icon }) => (
                <article
                  key={title}
                  className="group rounded-[1.75rem] border border-[#E4E8E1] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#E9ECE6] text-[#276302]">
                    <Icon aria-hidden="true" size={23} />
                  </span>

                  <h3 className="mt-5 text-xl font-black tracking-[-0.03em] text-[#12240A]">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-[#55634D]" lang="bn">
                    {description}
                  </p>

                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-[#276302] underline-offset-4 transition hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-4"
                  >
                    {linkLabel}

                    <ArrowUpRight
                      aria-hidden="true"
                      className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      size={18}
                    />
                  </a>
                </article>
              ),
            )}
          </div>
        </div>
      </section>
    </PublicPageShell>
  );
}
