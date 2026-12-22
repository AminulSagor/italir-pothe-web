import {
  BookOpenCheck,
  GraduationCap,
  Languages,
  ListChecks,
  MessageSquareText,
  QrCode,
} from "lucide-react";

/** What the printed book contains, as stated in the book. */
export const BOOK_FEATURES = [
  {
    title: "A0 থেকে CILS A2",
    description: "৩২টি অধ্যায়ে গ্রামার, আর ৩টি পূর্ণাঙ্গ CILS A2 সিমুলেশন।",
    icon: GraduationCap,
  },
  {
    title: "১০০০+ শব্দ",
    description: "গুরুত্বপূর্ণ শব্দ, অর্থ ও উচ্চারণসহ।",
    icon: Languages,
  },
  {
    title: "১৪০টি ভার্ব",
    description: "সবচেয়ে দরকারি ক্রিয়াগুলো এক জায়গায়।",
    icon: ListChecks,
  },
  {
    title: "Speaking Boost",
    description: "রোল-প্লে ও মনোলগসহ কথা বলার প্রচুর অনুশীলন।",
    icon: MessageSquareText,
  },
  {
    title: "QR কোড লিসেনিং",
    description: "ফোনে স্ক্যান করে অডিও শুনুন।",
    icon: QrCode,
  },
  {
    title: "সহজ বাংলায় ব্যাখ্যা",
    description: "উদাহরণসহ গ্রামার, আর প্রতিটি অনুশীলনের উত্তর।",
    icon: BookOpenCheck,
  },
];
