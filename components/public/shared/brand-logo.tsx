import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  /** Use the version with white text, for dark backgrounds. */
  onDark?: boolean;
}

export function BrandLogo({ onDark = false }: BrandLogoProps) {
  return (
    <Link
      aria-label="Italir Pothe home"
      className="inline-flex shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#276302] focus-visible:ring-offset-4"
      href="/"
    >
      <Image
        alt=""
        className="h-9 w-auto sm:h-10"
        height={176}
        priority={!onDark}
        src={
          onDark
            ? "/images/brand/logo-white-text.webp"
            : "/images/brand/logo-dark-text.webp"
        }
        width={754}
      />
    </Link>
  );
}
