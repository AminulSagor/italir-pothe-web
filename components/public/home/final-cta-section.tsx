import { BookOpen, Smartphone } from "lucide-react";
import Link from "next/link";

import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import { WhatsAppLink } from "@/components/public/shared/whatsapp-link";

export function FinalCtaSection() {
  return (
    <section className="bg-[#F3F5F1] py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#E9ECE6] text-[#276302]">
          <Smartphone aria-hidden="true" size={27} />
        </span>

        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black tracking-[-0.05em] text-[#12240A] sm:text-5xl">
          One path, one destination
        </h2>

        <p
          className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#55634D]"
          lang="bn"
        >
          আজই ইতালিয়ান শেখা শুরু করুন। Google Play বা App Store থেকে Italir
          Pothe ডাউনলোড করুন।
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <DownloadAppButton size="lg" />
          <DownloadAppButton store="app-store" size="lg" />

          <Link
            href="/books"
            className="inline-flex h-[3.25rem] items-center justify-center gap-2 rounded-full border border-[#CDD4C8] bg-white px-7 text-base font-bold text-[#12240A] transition hover:border-[#7CAC8D] hover:bg-[#F3F5F1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-2"
          >
            <BookOpen aria-hidden="true" size={18} />
            <span lang="bn">বইটি দেখুন</span>
          </Link>
        </div>

        <WhatsAppLink className="mt-6" />
      </div>
    </section>
  );
}
