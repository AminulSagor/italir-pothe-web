import { ArrowRight } from "lucide-react";

import { WhatsAppIcon } from "@/components/public/shared/whatsapp-link";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

interface WhatsAppBannerProps {
  /** What people can write about, in Bangla. */
  topic: string;
  className?: string;
}

/** A notice in its own colour that opens a WhatsApp chat. */
export function WhatsAppBanner({ topic, className = "" }: WhatsAppBannerProps) {
  return (
    <a
      className={`group flex items-center gap-4 rounded-[1.75rem] bg-[#F8C84A] p-5 !text-[#12240A] transition hover:bg-[#F3BC2E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#276302] focus-visible:ring-offset-2 sm:gap-6 sm:px-8 sm:py-7 ${className}`}
      href={PUBLIC_SITE_CONFIG.whatsappUrl}
      lang="bn"
      rel="noopener noreferrer"
      target="_blank"
    >
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#12240A] text-white sm:size-16">
        <WhatsAppIcon size={32} />
      </span>
      <span className="min-w-0 flex-1 text-xl font-bold leading-[1.4] sm:text-3xl">
        {topic} WhatsApp-এ যোগাযোগ করুন
      </span>
      <ArrowRight
        aria-hidden="true"
        className="shrink-0 transition group-hover:translate-x-1"
        size={28}
      />
    </a>
  );
}
