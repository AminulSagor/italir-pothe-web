import {
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  CarFront,
  CaseSensitive,
  ChefHat,
  Coins,
  Compass,
  FileCheck,
  FileUser,
  GraduationCap,
  Handshake,
  Hash,
  IdCard,
  Mail,
  MessageCircle,
  MessagesSquare,
  Plane,
  Puzzle,
  ReceiptText,
  School,
  Sun,
  UsersRound,
} from "lucide-react";

import type { BlogIcon, BlogPost } from "@/types/blog/blog.type";

const COVERS: Record<BlogIcon, { icon: typeof BookOpen; tone: string }> = {
  visa: { icon: Plane, tone: "bg-[#1C4A04] text-white" },
  coins: { icon: Coins, tone: "bg-[#F8C84A] text-[#12240A]" },
  job: { icon: BriefcaseBusiness, tone: "bg-[#DCE8F5] text-[#12304F]" },
  document: { icon: FileCheck, tone: "bg-[#12304F] text-white" },
  cv: { icon: FileUser, tone: "bg-[#276302] text-white" },
  book: { icon: BookOpen, tone: "bg-[#276302] text-white" },
  calendar: { icon: CalendarDays, tone: "bg-[#DCE8F5] text-[#12304F]" },
  compass: { icon: Compass, tone: "bg-[#1C4A04] text-white" },
  alphabet: { icon: CaseSensitive, tone: "bg-[#F8C84A] text-[#12240A]" },
  phrases: { icon: MessageCircle, tone: "bg-[#12304F] text-white" },
  exam: { icon: GraduationCap, tone: "bg-[#1C4A04] text-white" },
  family: { icon: UsersRound, tone: "bg-[#F8C84A] text-[#12240A]" },
  student: { icon: School, tone: "bg-[#DCE8F5] text-[#12304F]" },
  talent: { icon: Handshake, tone: "bg-[#276302] text-white" },
  season: { icon: Sun, tone: "bg-[#1C4A04] text-white" },
  interview: { icon: MessagesSquare, tone: "bg-[#12304F] text-white" },
  letter: { icon: Mail, tone: "bg-[#F8C84A] text-[#12240A]" },
  payslip: { icon: ReceiptText, tone: "bg-[#276302] text-white" },
  licence: { icon: CarFront, tone: "bg-[#DCE8F5] text-[#12304F]" },
  restaurant: { icon: ChefHat, tone: "bg-[#1C4A04] text-white" },
  numbers: { icon: Hash, tone: "bg-[#F8C84A] text-[#12240A]" },
  verbs: { icon: Puzzle, tone: "bg-[#12304F] text-white" },
  permit: { icon: IdCard, tone: "bg-[#DCE8F5] text-[#12304F]" },
};

interface BlogCoverProps {
  post: Pick<BlogPost, "coverText" | "icon">;
  large?: boolean;
}

/** A drawn cover: the topic in Italian next to a large icon. */
export function BlogCover({ post, large = false }: BlogCoverProps) {
  const { icon: Icon, tone } = COVERS[post.icon];

  return (
    <div
      aria-hidden="true"
      className={`relative flex items-end overflow-hidden ${tone} ${
        large
          ? "aspect-[16/8] rounded-[2rem] p-7 sm:aspect-[16/6] sm:p-12"
          : "aspect-[16/9] p-6"
      }`}
    >
      <Icon
        className={`absolute -right-[4%] -top-[14%] h-[105%] w-auto opacity-[0.16]`}
        strokeWidth={1.25}
      />
      <span
        className={`relative max-w-[80%] font-extrabold leading-[1.1] tracking-[-0.03em] ${
          large ? "text-4xl sm:text-6xl" : "text-3xl"
        }`}
        lang="it"
      >
        {post.coverText}
      </span>
    </div>
  );
}
