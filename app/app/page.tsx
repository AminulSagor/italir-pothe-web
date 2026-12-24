import type { Metadata } from "next";
import Image from "next/image";

import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { DownloadAppButton } from "@/components/public/shared/download-app-button";

export const metadata: Metadata = {
  alternates: { canonical: "/app" },
  title: "Download the app",
  description:
    "Italir Pothe অ্যাপ ডাউনলোড করুন, Android ও iPhone-এর জন্য। বাংলায় ইতালিয়ান শিখুন।",
};

/** Phones are sent to their store in next.config.ts before this page loads. */
export default function AppDownloadPage() {
  return (
    <PublicPageShell>
      <section className="bg-[#F3F5F1]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <h1 className="text-4xl font-bold leading-[1.3] text-[#12240A] sm:text-5xl">
              Italir Pothe অ্যাপ ডাউনলোড করুন
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#55634D] sm:text-xl">
              Android আর iPhone, দুটোতেই চলে। আপনার ফোনের স্টোর বেছে নিন, অথবা
              ফোনের ক্যামেরা দিয়ে QR কোডটি স্ক্যান করুন।
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <DownloadAppButton size="lg" />
              <DownloadAppButton size="lg" store="app-store" />
            </div>
          </div>
          <Image
            alt="Italir Pothe অ্যাপ ডাউনলোডের QR কোড"
            className="mx-auto w-full max-w-[300px] rounded-[1.75rem] border border-[#E4E8E1] bg-white p-3"
            height={1200}
            priority
            src="/images/italir-pothe-app-qr.png"
            width={1200}
          />
        </div>
      </section>
    </PublicPageShell>
  );
}
