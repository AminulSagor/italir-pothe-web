import type { LucideIcon } from "lucide-react";

export interface LibraryIcon {
  name: string;
  icon: LucideIcon;
}

export interface IconCategory {
  id: string;
  label: string;
  total: number;
  icon: LucideIcon;
  icons: LibraryIcon[];
}
