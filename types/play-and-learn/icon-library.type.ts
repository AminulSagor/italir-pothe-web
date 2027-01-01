export interface LibraryIcon {
  name: string;
  /** Characters of the icon font. */
  filled: string;
  outlined: string;
}

export interface IconCategory {
  id: string;
  label: string;
  /** Name of the icon next to the label. */
  iconName: string;
  icons: LibraryIcon[];
}
