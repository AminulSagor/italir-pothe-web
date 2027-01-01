import { createElement } from "react";
import { Store, type LucideIcon } from "lucide-react";

import { ICON_CATEGORIES } from "@/constant/play-and-learn-icons.constant";

const ICONS = new Map<string, LucideIcon>(
  ICON_CATEGORIES.flatMap((category) => category.icons.map(({ name, icon }) => [name, icon] as const)),
);

interface MapIconProps {
  name: string;
  className?: string;
}

/** Icon of a region or milestone by its saved name. */
const MapIcon = ({ name, className }: MapIconProps) => createElement(ICONS.get(name) ?? Store, { className });

export default MapIcon;
