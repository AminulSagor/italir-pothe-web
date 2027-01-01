import localFont from "next/font/local";

import { ICON_CATEGORIES } from "@/constant/play-and-learn-icons.constant";

const iconFont = localFont({
  src: "../../_fonts/material-icons.woff2",
  weight: "400",
  style: "normal",
  display: "block",
  preload: false,
  adjustFontFallback: false,
});

const ICONS = new Map(ICON_CATEGORIES.flatMap((category) => category.icons).map((icon) => [icon.name, icon]));

/** Names of the first, smaller library. */
const OLD_NAMES: Record<string, string> = {
  bakery: "bakery_dining",
  cardiology: "monitor_heart",
  chef: "restaurant_menu",
  graduation: "school",
  nutrition: "local_dining",
  partly_cloudy: "wb_cloudy",
  pizza: "local_pizza",
  rainy: "thunderstorm",
  stethoscope: "medical_services",
  sunny: "wb_sunny",
  theater: "theater_comedy",
};

interface MapIconProps {
  name: string;
  outlined?: boolean;
  className?: string;
}

/** Icon of a region or milestone by its saved name. An unknown name shows a shop. */
const MapIcon = ({ name, outlined = false, className }: MapIconProps) => {
  const icon = ICONS.get(OLD_NAMES[name] ?? name) ?? ICONS.get("storefront");

  return (
    <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 ${className ?? ""}`}>
      <text y="24" fontSize="24" fill="currentColor" className={iconFont.className}>
        {outlined ? icon?.outlined : icon?.filled}
      </text>
    </svg>
  );
};

export default MapIcon;
