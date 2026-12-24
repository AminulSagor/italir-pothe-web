import { ArrowRight } from "lucide-react";

import { WhatsAppIcon } from "@/components/public/shared/whatsapp-link";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

interface WhatsAppBannerProps {
  className?: string;
}

/** A notice in its own colour that opens a WhatsApp chat. */
export function WhatsAppBanner({ className = "" }: WhatsAppBannerProps) {
  return (
    <a
      className={`group relative flex items-center overflow-hidden gap-4 rounded-[1.75rem] bg-[#F8C84A] p-5 !text-[#12240A] transition hover:bg-[#F3BC2E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#276302] focus-visible:ring-offset-2 sm:gap-6 sm:px-8 sm:py-7 ${className}`}
      href={PUBLIC_SITE_CONFIG.whatsappUrl}
      lang="bn"
      rel="noopener noreferrer"
      target="_blank"
    >
      <span aria-hidden="true" className="notice-shine" />
      <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-[#12240A] text-white sm:size-16">
        <span aria-hidden="true" className="notice-ring" />
        <WhatsAppIcon size={32} />
      </span>
      <span className="relative min-w-0 flex-1 text-xl font-bold leading-[1.4] sm:text-3xl">
        লাইভ কোর্স, প্রো কোর্স এবং বই সম্পর্কে জানতে আমাদের মেসেজ করুন
      </span>
      <ArrowRight
        aria-hidden="true"
        className="notice-arrow relative shrink-0"
        size={28}
      />
    </a>
  );
}
