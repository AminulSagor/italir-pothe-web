import { PUBLIC_SITE_CONFIG } from "@/constant/public-site.constant";

export function WhatsAppIcon({
  className,
  size = 24,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.9}
      viewBox="0 0 24 24"
      width={size}
    >
      <path d="M3 21l1.5-5A9 9 0 1 1 8 19.6Z" />
      <path d="M8.8 8.2c-.6 3.6 3.4 7.6 7 7l.5-1.9-2.2-1.1-1 1c-1.2-.5-2-1.3-2.4-2.4l1-1-1-2.2Z" />
    </svg>
  );
}

interface WhatsAppLinkProps {
  /** Use on a dark green background. */
  onDark?: boolean;
  className?: string;
}

/** Opens a WhatsApp chat with Italir Pothe and shows the number. */
export function WhatsAppLink({
  onDark = false,
  className = "",
}: WhatsAppLinkProps) {
  return (
    <a
      className={`inline-flex items-center gap-3 rounded-xl border px-5 py-3 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        onDark
          ? "border-white/30 !text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-[#12240A]"
          : "border-[#276302] bg-white !text-[#276302] hover:bg-[#F3F5F1] focus-visible:ring-[#276302]"
      } ${className}`}
      href={PUBLIC_SITE_CONFIG.whatsappUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <WhatsAppIcon className="shrink-0" size={28} />
      <span className="text-left leading-tight">
        <span className="block text-sm font-semibold" lang="bn">
          WhatsApp-এ যোগাযোগ করুন
        </span>
        <span className="block whitespace-nowrap text-lg font-extrabold">
          {PUBLIC_SITE_CONFIG.whatsappNumber}
        </span>
      </span>
    </a>
  );
}

/** Stays in the corner of every public page, so contact is one tap away. */
export function WhatsAppFloatingButton() {
  return (
    <a
      aria-label={`WhatsApp-এ যোগাযোগ করুন ${PUBLIC_SITE_CONFIG.whatsappNumber}`}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#276302] p-3.5 font-bold !text-white shadow-lg ring-2 ring-white transition hover:bg-[#1C4A04] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#12240A] sm:px-5"
      href={PUBLIC_SITE_CONFIG.whatsappUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <WhatsAppIcon size={28} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
