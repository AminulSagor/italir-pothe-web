import type {
  PublicFeature,
  PublicNavigationItem,
  WebinarCategory,
} from "@/types/public-site/public-site.type";

export const PUBLIC_SITE_CONFIG = {
  name: "Italir Pothe",
  shortDescription:
    "বাংলায় ইতালিয়ান ভাষা শেখা, কাজের প্রস্তুতি, লাইভ ওয়েবিনার ও পরীক্ষার অনুশীলন, সব এক জায়গায়।",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@italirpothe.com",
  whatsappNumber: "+39 351 006 6920",
  whatsappUrl: "https://wa.me/393510066920",
  youtubeUrl: "https://www.youtube.com/@italirpothe",
  /** The free A0 to A1 course. */
  youtubeCourseUrl:
    "https://www.youtube.com/playlist?list=PLCguzgILAqsy2GQr74fD-Hh4w8esKA-GX",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://italirpothe.com",
  googlePlayUrl:
    "https://play.google.com/store/apps/details?id=com.shafacode.italir_pothe&pcampaignid=web_share",
  appStoreUrl: "https://apps.apple.com/us/app/italir-pothe/id6789636668",

  facebookPageUrl: "https://www.facebook.com/ItalirPothe",
  facebookGroupUrl: "https://www.facebook.com/groups/1816913385931720",
} as const;

export const PUBLIC_NAVIGATION: PublicNavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Books", href: "/books" },
  { label: "Webinars", href: "/webinars" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const PUBLIC_FEATURES: PublicFeature[] = [
  {
    title: "Structured Italian courses",
    description:
      "Learn with guided lessons, vocabulary practice, quizzes and clear progress tracking.",
    icon: "book-open",
  },
  {
    title: "Survival Italian",
    description:
      "Practice useful Italian for everyday conversations and real-life situations.",
    icon: "messages",
  },
  {
    title: "Career skill building",
    description:
      "Develop workplace language and practical skills for professional growth.",
    icon: "briefcase",
  },
  {
    title: "CV preparation",
    description:
      "Create a professional profile and prepare a well-structured CV for opportunities.",
    icon: "file-text",
  },
  {
    title: "Exam practice",
    description:
      "Check your level and prepare for exams with guided practice.",
    icon: "badge-check",
  },
  {
    title: "Progress and rewards",
    description:
      "Stay motivated with XP, learning streaks, leagues, achievements and rewards.",
    icon: "trophy",
  },
];

export const WEBINAR_CATEGORIES: WebinarCategory[] = [
  {
    title: "Language workshops",
    description:
      "গ্রামার, উচ্চারণ ও ব্যবহারিক ইতালিয়ান নিয়ে লাইভ সেশনে যোগ দিন।",
    icon: "presentation",
  },
  {
    title: "Career conversations",
    description:
      "কাজের জায়গায় কথা বলা, প্রস্তুতি ও ক্যারিয়ার নিয়ে আলোচনা থেকে শিখুন।",
    icon: "messages-square",
  },
  {
    title: "Live questions and answers",
    description:
      "সরাসরি প্রশ্ন করুন এবং সহজ ভাষায় উত্তর পান।",
    icon: "circle-help",
  },
];
