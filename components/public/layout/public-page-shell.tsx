import { Anek_Bangla, Plus_Jakarta_Sans } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";

import { PublicFooter } from "@/components/public/layout/public-footer";
import { PublicNavbar } from "@/components/public/layout/public-navbar";
import { PublicToaster } from "@/components/public/shared/public-toaster";
import { WhatsAppFloatingButton } from "@/components/public/shared/whatsapp-link";

// The mobile app's typeface, used on all public pages.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

// Bangla text on the public pages.
const anekBangla = Anek_Bangla({
  variable: "--font-anek-bangla",
  subsets: ["bengali"],
  display: "swap",
});

const publicTheme = {
  fontFamily: "var(--font-jakarta), var(--font-anek-bangla), sans-serif",
  "--eyebrow-color": "#276302",
} as CSSProperties;

interface PublicPageShellProps {
  children: ReactNode;
  header?: ReactNode;
  showFooter?: boolean;
}

export function PublicPageShell({
  children,
  header = <PublicNavbar />,
  showFooter = true,
}: PublicPageShellProps) {
  return (
    <div
      className={`${jakarta.variable} ${anekBangla.variable} min-h-screen bg-white text-[#12240A]`}
      style={publicTheme}
    >
      <PublicToaster />

      <a
        className="fixed left-4 top-3 z-[200] -translate-y-24 rounded-full bg-[#276302] px-5 py-3 text-sm font-bold text-white transition focus:translate-y-0"
        href="#main-content"
      >
        Skip to main content
      </a>

      {header}

      <main id="main-content">{children}</main>

      {showFooter && <PublicFooter />}

      <WhatsAppFloatingButton />
    </div>
  );
}
