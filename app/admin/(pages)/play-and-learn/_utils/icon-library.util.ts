import { Store } from "lucide-react";

import { ICON_CATEGORIES } from "@/mock/play-and-learn/icon-library.mock";
import type { LibraryIcon } from "@/types/play-and-learn/icon-library.type";

export const findLibraryIcon = (name: string): LibraryIcon => {
  for (const category of ICON_CATEGORIES) {
    const match = category.icons.find((item) => item.name === name);
    if (match) return match;
  }
  return { name: "storefront", icon: Store };
};
