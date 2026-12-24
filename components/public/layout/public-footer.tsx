import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { BrandLogo } from "@/components/public/shared/brand-logo";
import {
  PUBLIC_NAVIGATION,
  PUBLIC_SITE_CONFIG,
} from "@/constant/public-site.constant";
import { FacebookIcon } from "../shared/facebook-icon";
import { WhatsAppIcon } from "../shared/whatsapp-link";
import { YouTubeIcon } from "../shared/youtube-icon";

const informationLinks = [
  { label: "Verify Certificate", href: "/certificates/verify" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Account Deletion", href: "/account-deletion" },
] as const;

export function PublicFooter() {
  return (
    <footer className="border-t border-[#E4E8E1] bg-[#12240A] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.2fr] lg:px-8 lg:py-16">
        <div className="max-w-sm">
          <BrandLogo onDark />

          <p className="mt-6 text-sm leading-7 text-white/65">
            {PUBLIC_SITE_CONFIG.shortDescription}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#C9D6C1]">
            Explore
          </h2>

          <ul className="mt-5 space-y-3">
            {PUBLIC_NAVIGATION.slice(0, 5).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-white/70 transition hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#C9D6C1]">
            Information
          </h2>

          <ul className="mt-5 space-y-3">
            {[...PUBLIC_NAVIGATION.slice(5), ...informationLinks].map(
              (item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#C9D6C1]">
            Community &amp; support
          </h2>

          <div className="mt-5 space-y-3">
            <a
              href={PUBLIC_SITE_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit the Italir Pothe YouTube channel"
              className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <YouTubeIcon className="size-[19px] shrink-0 text-[#C9D6C1]" />

              <span className="flex-1">Watch us on YouTube</span>

              <ArrowUpRight aria-hidden="true" size={17} />
            </a>

            <a
              href={PUBLIC_SITE_CONFIG.facebookPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit the Italir Pothe Facebook page"
              className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <FacebookIcon className="shrink-0 text-[#C9D6C1]" size={19} />

              <span className="flex-1">Follow our Facebook page</span>

              <ArrowUpRight aria-hidden="true" size={17} />
            </a>

            <a
              href={PUBLIC_SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contact Italir Pothe on WhatsApp"
              className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <WhatsAppIcon className="shrink-0 text-[#C9D6C1]" size={19} />

              <span className="flex-1">
                WhatsApp {PUBLIC_SITE_CONFIG.whatsappNumber}
              </span>

              <ArrowUpRight aria-hidden="true" size={17} />
            </a>

            <a
              href={`mailto:${PUBLIC_SITE_CONFIG.contactEmail}`}
              className="flex items-center gap-3 rounded-2xl bg-white/5 p-4 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <Mail
                aria-hidden="true"
                className="shrink-0 text-[#C9D6C1]"
                size={19}
              />

              <span className="min-w-0 flex-1 truncate">
                {PUBLIC_SITE_CONFIG.contactEmail}
              </span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-white/50 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} Italir Pothe. All rights reserved.</p>

          <p>বাংলায় সহজে ইতালিয়ান শিখুন।</p>
        </div>
      </div>
    </footer>
  );
}
