import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import type { BlogOffer as Offer } from "@/types/blog/blog.type";

const OFFERS: Record<
  Offer,
  { title: string; text: string; link?: { label: string; href: string } }
> = {
  app: {
    title: "কাজের ইতালিয়ান শিখুন, ফ্রিতে",
    text: "Italir Pothe অ্যাপে ১০টি পেশার ৯,০০০-এর বেশি বাক্য আছে, বাংলা অর্থসহ।",
  },
  cv: {
    title: "নিজের Europass CV নিজেই তৈরি করুন",
    text: "Italir Pothe অ্যাপের CV Builder দিয়ে ফ্রিতে CV বানাতে পারবেন।",
  },
  book: {
    title: "ইতালিয়ান ভাষা সহজ পাঠ",
    text: "শূন্য থেকে CILS A2 পর্যন্ত, এক বইয়েই, সহজ বাংলায়। বাংলাদেশ ও ইতালি, দুই জায়গাতেই পাওয়া যায়।",
    link: { label: "বইটি দেখুন", href: "/books" },
  },
  course: {
    title: "CILS A2-র জন্য তৈরি হোন",
    text: "ভিডিও ক্লাস, কুইজ আর CILS সিমুলেশনসহ আমাদের কোর্সগুলো দেখুন।",
    link: { label: "কোর্স দেখুন", href: "/courses" },
  },
};

/** What we offer the reader at the end of a post. */
export function BlogOffer({ offer }: { offer: Offer }) {
  const { title, text, link } = OFFERS[offer];

  return (
    <section className="mt-14 rounded-[1.75rem] bg-[#1C4A04] p-7 text-white sm:p-10">
      <h2 className="text-2xl font-bold leading-[1.4] sm:text-3xl">{title}</h2>
      <p className="mt-3 text-lg leading-8 text-white/85">{text}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {link ? (
          <Link
            className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-7 text-lg font-bold !text-[#1C4A04] transition hover:bg-[#EAF0E7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
            href={link.href}
          >
            {link.label}
            <ArrowRight aria-hidden="true" size={20} />
          </Link>
        ) : (
          <>
            <DownloadAppButton size="lg" />
            <DownloadAppButton size="lg" store="app-store" />
          </>
        )}
      </div>
    </section>
  );
}
