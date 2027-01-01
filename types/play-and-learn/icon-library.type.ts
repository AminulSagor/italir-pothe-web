import type { LucideIcon } from "lucide-react";

export interface LibraryIcon {
  name: string;
  icon: LucideIcon;
}

export interface IconCategory {
  id: string;
  label: string;
  icon: LucideIcon;
  icons: LibraryIcon[];
}
