import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BOOK_FEATURES } from "@/components/public/home/book-features";
import { WhatsAppLink } from "@/components/public/shared/whatsapp-link";

export function BookSection() {
  return (
    <section className="bg-[#12240A] py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="relative mx-auto w-full max-w-[430px]">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-4 shadow-2xl">
            <div className="relative aspect-[908/1309] overflow-hidden rounded-[1.4rem] bg-white">
              <Image
                alt="Italir Pothe Italian language learning book cover"
                className="object-cover"
                fill
                sizes="(max-width: 640px) 90vw, 430px"
                src="/images/italir-pothe-book-cover-2026.webp"
              />
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-white/70">
            Italir Pothe books
          </p>
          <h2
            className="mt-3 max-w-2xl text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]"
            lang="bn"
          >
            ইতালিয়ান শেখার পূর্ণাঙ্গ বই, সহজ বাংলায়
          </h2>
          <p
            className="mt-6 max-w-2xl text-lg leading-8 text-white/75"
            lang="bn"
          >
            “ইতালিয়ান ভাষা সহজ পাঠ”: একদম শুরু থেকে CILS A2 পর্যন্ত, এক বইয়েই,
            সহজ বাংলায়।
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2" lang="bn">
            {BOOK_FEATURES.map(({ title, description, icon: Icon }) => (
              <li
                className="flex items-start gap-3 rounded-2xl bg-white/[0.08] p-4"
                key={title}
              >
                <Icon
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-white/70"
                  size={22}
                />
                <span>
                  <span className="block text-lg font-bold">{title}</span>
                  <span className="block leading-7 text-white/70">
                    {description}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-white px-7 text-lg font-bold !text-[#1C4A04] transition hover:bg-[#E9ECE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#12240A]"
              href="/books#preview"
              lang="bn"
            >
              কিছু পৃষ্ঠা পড়ে দেখুন
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <WhatsAppLink className="justify-center" onDark />
          </div>
        </div>
      </div>
    </section>
  );
}
