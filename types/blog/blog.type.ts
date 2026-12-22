/** Text may contain **bold** and [label](href). */
export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; title: string; text: string }
  | { type: "promo"; offer: BlogOffer };

export type BlogCategory = "visa" | "work" | "language";

export type BlogIcon =
  | "alphabet"
  | "book"
  | "calendar"
  | "coins"
  | "compass"
  | "cv"
  | "document"
  | "exam"
  | "family"
  | "interview"
  | "job"
  | "letter"
  | "licence"
  | "numbers"
  | "payslip"
  | "permit"
  | "phrases"
  | "restaurant"
  | "season"
  | "student"
  | "talent"
  | "verbs"
  | "visa";

/** What the reader is offered inside or at the end of a post. */
export type BlogOffer = "app" | "book" | "course" | "cv" | "pdf";

export interface BlogPost {
  slug: string;
  title: string;
  /** Shorter title for the Google result. */
  seoTitle: string;
  description: string;
  category: BlogCategory;
  icon: BlogIcon;
  /** Short Italian words shown on the cover. */
  coverText: string;
  publishedAt: string;
  updatedAt: string;
  intro: string;
  blocks: BlogBlock[];
  faq: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
  offer: BlogOffer;
}
