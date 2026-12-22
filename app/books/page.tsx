import type { Metadata } from "next";
import Image from "next/image";
import { Sparkles } from "lucide-react";

import { BOOK_FEATURES } from "@/components/public/home/book-features";
import { BookPreview } from "@/components/public/home/book-preview";
import { PublicPageShell } from "@/components/public/layout/public-page-shell";
import { PageHero } from "@/components/public/shared/page-hero";
import { WhatsAppLink } from "@/components/public/shared/whatsapp-link";

export const metadata: Metadata = {
  title: "Books",
  description:
    "Discover Italir Pothe printed resources for learning Italian with Bangla-friendly guidance.",
};

export default function BooksPage() {
  return (
    <PublicPageShell>
      <PageHero
        eyebrow="Printed learning resources"
        title="A0 থেকে CILS A2, এক বইয়েই"
        description="বাংলা উচ্চারণ, সহজ গ্রামার আর ধাপে ধাপে অনুশীলনসহ ছাপা বই দিয়ে ইতালিয়ান শিখুন।"
      />

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-16 lg:px-8">
          <div className="mx-auto w-full max-w-[420px] lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[2rem] border border-[#E4E8E1] bg-[#F3F5F1] p-4 shadow-[0_22px_60px_rgba(24,70,44,0.12)]">
              <div className="relative aspect-[908/1309] overflow-hidden rounded-[1.4rem] bg-white">
                <Image
                  fill
                  priority
                  alt="Cover of the Italir Pothe Italian language learning book"
                  className="object-cover"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 420px, 38vw"
                  src="/images/italir-pothe-book-cover-2026.webp"
                />
              </div>
            </div>
          </div>

          <article className="min-w-0 lg:py-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E9ECE6] px-4 py-2 text-sm font-bold text-[#276302]">
              <Sparkles aria-hidden="true" size={16} />
              Bangla-friendly Italian learning
            </div>

            <h2 className="mt-5 text-balance text-4xl font-extrabold leading-[1.3] text-[#12240A] sm:text-5xl">
              ইতালিয়ান ভাষা সহজ পাঠ
            </h2>

            <p className="mt-3 text-xl font-bold text-[#34422C]">
              Italir Pothe
            </p>

            <p
              className="mt-5 max-w-2xl text-pretty text-lg leading-8 text-[#55634D]"
              lang="bn"
            >
              একদম শুরু থেকে CILS A2 পর্যন্ত, এক বইয়েই, সহজ বাংলায়। নিজে নিজে
              পড়ার জন্য ধাপে ধাপে সাজানো।
            </p>

            <h3
              className="mt-8 text-2xl font-extrabold text-[#12240A]"
              lang="bn"
            >
              বইয়ে যা যা পাচ্ছেন
            </h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2" lang="bn">
              {BOOK_FEATURES.map(({ title, description, icon: Icon }) => (
                <li className="rounded-2xl bg-[#F3F5F1] p-5" key={title}>
                  <Icon
                    aria-hidden="true"
                    className="text-[#276302]"
                    size={25}
                  />
                  <span className="mt-3 block text-lg font-extrabold text-[#12240A]">
                    {title}
                  </span>
                  <span className="mt-1 block leading-7 text-[#55634D]">
                    {description}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-8 font-semibold text-[#34422C]" lang="bn">
              বই সম্পর্কে জানতে আমাদের লিখুন:
            </p>
            <WhatsAppLink className="mt-3" />
          </article>
        </div>
      </section>

      <BookPreview />
    </PublicPageShell>
  );
}
