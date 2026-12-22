import { MapPin } from "lucide-react";

/** Where the printed book can be bought. */
export function BookAvailability({ className = "" }: { className?: string }) {
  return (
    <p
      className={`flex items-center gap-3 text-lg font-bold leading-7 ${className}`}
      lang="bn"
    >
      <MapPin aria-hidden="true" className="shrink-0" size={24} />
      বাংলাদেশ ও ইতালি, দুই জায়গাতেই পাওয়া যায়
    </p>
  );
}
