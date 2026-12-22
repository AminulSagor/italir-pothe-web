import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Languages,
} from "lucide-react";

import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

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
          <h2 className="mt-4 max-w-2xl text-4xl font-black tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Continue learning with our printed guide
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            “ইতালিয়ান ভাষা সহজ পাঠ” takes you from A0 to A2 in 32 chapters, with
            grammar in simple Bangla and practice for the CILS A2 exam.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-white/[0.08] p-4">
              <Languages
                aria-hidden="true"
                className="text-white/70"
                size={22}
              />
              <span className="font-bold">1000+ words with pronunciation</span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-white/[0.08] p-4">
              <BookOpenCheck
                aria-hidden="true"
                className="text-white/70"
                size={22}
              />
              <span className="font-bold">QR code listening on your phone</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 font-bold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              href="/books"
            >
              View book details
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
