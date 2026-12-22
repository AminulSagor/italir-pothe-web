import { ArrowRight } from "lucide-react";

import { WhatsAppIcon } from "@/components/public/shared/whatsapp-link";
import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

/** Full-width line on the home page that opens a WhatsApp chat. */
export function ContactStrip() {
  return (
    <a
      className="group block bg-[#276302] !text-white transition hover:bg-[#1C4A04] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white"
      href={PUBLIC_SITE_CONFIG.whatsappUrl}
      lang="bn"
      rel="noopener noreferrer"
      target="_blank"
    >
      <span className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-6 text-lg font-bold sm:gap-4 sm:text-2xl">
        <WhatsAppIcon className="shrink-0" size={30} />
        যেকোনো প্রয়োজনে যোগাযোগ করুন
        <ArrowRight
          aria-hidden="true"
          className="shrink-0 transition group-hover:translate-x-1"
          size={24}
        />
      </span>
    </a>
  );
}
