import {
  ArrowRight,
  BookOpen,
  FileDown,
  FileUser,
  GraduationCap,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

import { DownloadAppButton } from "@/components/public/shared/download-app-button";
import { WhatsAppIcon } from "@/components/public/shared/whatsapp-link";
import { YouTubeIcon } from "@/components/public/shared/youtube-icon";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";
import type { BlogOffer as Offer } from "@/types/blog/blog.type";

interface OfferContent {
  title: string;
  text: string;
  icon: typeof BookOpen;
  /** Colours of the short notice inside a post. */
  tone: string;
  /** Without a link, the app store buttons are shown. */
  link?: { label: string; href: string };
}

const pdfMessage = encodeURIComponent(
  "আসসালামু আলাইকুম, আমি ফ্রি ইতালিয়ান শেখার PDF-টি পেতে চাই।",
);

const OFFERS: Record<Offer, OfferContent> = {
  app: {
    title: "কাজের ইতালিয়ান শিখুন, ফ্রিতে",
    text: "Italir Pothe অ্যাপে ১০টি পেশার ৯,০০০-এর বেশি বাক্য আছে, বাংলা অর্থসহ।",
    icon: Smartphone,
    tone: "bg-[#EAF0E7]",
  },
  cv: {
    title: "ফ্রিতে নিজের Europass CV বানান",
    text: "Italir Pothe অ্যাপের CV Builder-এ ৭টি ডিজাইন আছে। Professional ও Standard, দুই ধরনের ATS CV নিজেই বানাতে পারবেন।",
    icon: FileUser,
    tone: "bg-[#DCE8F5]",
  },
  book: {
    title: "ইতালিয়ান ভাষা সহজ পাঠ",
    text: "শূন্য থেকে CILS A2 পর্যন্ত, এক বইয়েই, সাথে ৩টি পূর্ণাঙ্গ CILS সিমুলেশন। বাংলাদেশ ও ইতালি, দুই জায়গাতেই পাওয়া যায়।",
    icon: BookOpen,
    tone: "bg-[#EAF0E7]",
    link: { label: "বইটি দেখুন", href: "/books" },
  },
  course: {
    title: "CILS A2-র জন্য তৈরি হোন",
    text: "ভিডিও ক্লাস, কুইজ আর CILS সিমুলেশনসহ আমাদের কোর্সগুলো দেখুন।",
    icon: GraduationCap,
    tone: "bg-[#EAF0E7]",
    link: { label: "কোর্স দেখুন", href: "/courses" },
  },
  pdf: {
    title: "ফ্রি ইতালিয়ান শেখার PDF",
    text: "A0 থেকে A1, সহজ বাংলায়। পেতে চাইলে WhatsApp-এ যোগাযোগ করুন। এই PDF ধরেই আমাদের YouTube চ্যানেলে পুরো ফ্রি কোর্স আছে।",
    icon: FileDown,
    tone: "bg-[#F8C84A]",
    link: {
      label: "WhatsApp-এ PDF নিন",
      href: `${PUBLIC_SITE_CONFIG.whatsappUrl}?text=${pdfMessage}`,
    },
  },
};

function OfferAction({ offer, onDark }: { offer: Offer; onDark: boolean }) {
  const { link } = OFFERS[offer];

  if (!link) {
    return (
      <>
        <DownloadAppButton size={onDark ? "lg" : "md"} />
        <DownloadAppButton size={onDark ? "lg" : "md"} store="app-store" />
      </>
    );
  }

  const className = `inline-flex items-center gap-2 rounded-full font-bold transition focus-visible:outline-none focus-visible:ring-4 ${
    onDark
      ? "h-14 bg-white px-7 text-lg !text-[#1C4A04] hover:bg-[#EAF0E7] focus-visible:ring-white/50"
      : "h-12 bg-[#12240A] px-6 text-base !text-white hover:bg-[#1C4A04] focus-visible:ring-[#276302]/40"
  }`;

  if (link.href.startsWith("/")) {
    return (
      <Link className={className} href={link.href}>
        {link.label}
        <ArrowRight aria-hidden="true" size={20} />
      </Link>
    );
  }

  return (
    <>
      <a
        className={className}
        href={link.href}
        rel="noopener noreferrer"
        target="_blank"
      >
        <WhatsAppIcon size={22} />
        {link.label}
      </a>
      <a
        className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-base font-bold !text-[#12240A] transition hover:bg-[#F3F5F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#276302]/40"
        href={PUBLIC_SITE_CONFIG.youtubeCourseUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        <YouTubeIcon className="size-[22px] text-[#E11D1D]" />
        ফ্রি কোর্স দেখুন
      </a>
    </>
  );
}

/** A short notice between two parts of a post. */
export function BlogPromo({ offer }: { offer: Offer }) {
  const { title, text, icon: Icon, tone } = OFFERS[offer];

  return (
    <aside className={`mt-10 flex gap-4 rounded-[1.75rem] p-6 sm:gap-6 sm:p-8 ${tone}`}>
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-[#12240A] sm:size-14">
        <Icon aria-hidden="true" size={26} />
      </span>
      <div className="min-w-0">
        <p className="text-xl font-bold leading-[1.45] text-[#12240A] sm:text-2xl">
          {title}
        </p>
        <p className="mt-1.5 text-lg leading-[1.7] text-[#12240A]/85">{text}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <OfferAction offer={offer} onDark={false} />
        </div>
      </div>
    </aside>
  );
}

/** What we offer the reader at the end of a post. */
export function BlogOffer({ offer }: { offer: Offer }) {
  const { title, text } = OFFERS[offer];

  return (
    <section className="mt-14 rounded-[1.75rem] bg-[#1C4A04] p-7 text-white sm:p-10">
      <h2 className="text-2xl font-bold leading-[1.4] sm:text-3xl">{title}</h2>
      <p className="mt-3 text-lg leading-8 text-white/85">{text}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <OfferAction offer={offer} onDark />
      </div>
    </section>
  );
}

/** Invites the reader to the YouTube channel. */
export function BlogYouTubeLink() {
  return (
    <a
      className="group mt-5 flex items-center gap-4 rounded-[1.75rem] border border-[#E4E8E1] p-5 transition hover:bg-[#F3F5F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#276302]/40 sm:px-8 sm:py-6"
      href={PUBLIC_SITE_CONFIG.youtubeUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <YouTubeIcon className="size-10 shrink-0 text-[#E11D1D]" />
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-bold leading-7 text-[#12240A]">
          YouTube-এ আমাদের ফলো করুন
        </span>
        <span className="block leading-7 text-[#55634D]">
          A0 থেকে A1 ফ্রি কোর্স আর দরকারি তথ্য, সব বাংলায়।
        </span>
      </span>
      <ArrowRight
        aria-hidden="true"
        className="shrink-0 text-[#12240A] transition group-hover:translate-x-1"
        size={22}
      />
    </a>
  );
}
