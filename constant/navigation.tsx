import {
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  BookOpenText,
  Bot,
  Briefcase,
  ChartNoAxesColumn,
  ClipboardCheck,
  ClipboardList,
  Database,
  CreditCard,
  GraduationCap,
  Headphones,
  Languages,
  LayoutDashboard,
  Map,
  Mic,
  Network,
  Package,
  PenLine,
  Receipt,
  ShieldAlert,
  Smartphone,
  Sparkles,
  TrendingUp,
  Trophy,
  UserRound,
  UserRoundX,
  UsersRound,
} from "lucide-react";

import { NavigationGroup } from "../types/navigations/navigation";

export const adminNavigation: NavigationGroup[] = [
  {
    title: "Main",
    items: [
      {
        title: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Revenue & Analytics",
        href: "/admin/revenue-and-analytics",
        icon: BarChart3,
        children: [
          {
            title: "Course Performance",
            href: "/admin/revenue-and-analytics/course-performance",
            icon: ChartNoAxesColumn,
          },
          {
            title: "Package Performance",
            href: "/admin/revenue-and-analytics/package-performance",
            icon: Package,
          },
        ],
      },
    ],
  },
  {
    title: "Academy",
    items: [
      {
        title: "Course Directory",
        href: "/admin/course-directory",
        icon: BookOpen,
      },
      {
        title: "Audio Management",
        href: "/admin/audio-management",
        icon: Headphones,
      },
      {
        title: "Skill Builder Manager",
        href: "/admin/skill-builder-manager",
        icon: UsersRound,
      },
      {
        title: "Survival Italian",
        href: "/admin/survival-italian",
        icon: GraduationCap,
      },
      {
        title: "Final Exam Manager",
        href: "/admin/final-exam-manager",
        icon: ClipboardCheck,
        children: [
          {
            title: "Evaluation Center",
            href: "/admin/evaluation-center",
            icon: ClipboardCheck,
          },
        ],
      },
      {
        title: "CILS Question Bank",
        href: "/admin/cils-question-bank",
        icon: Database,
        children: [
          {
            title: "Listening",
            href: "/admin/cils-question-bank/listening",
            icon: Headphones,
          },
          {
            title: "Reading",
            href: "/admin/cils-question-bank/reading",
            icon: BookOpenText,
          },
          {
            title: "Writing",
            href: "/admin/cils-question-bank/writing",
            icon: PenLine,
          },
          {
            title: "Speaking",
            href: "/admin/cils-question-bank/speaking",
            icon: Mic,
          },
        ],
      },
      {
        title: "CILS Submissions",
        href: "/admin/cils-submissions",
        icon: ClipboardList,
      },
      {
        title: "Play & Learn",
        href: "/admin/play-and-learn",
        icon: Map,
        children: [
          {
            title: "Skill Editor Hub",
            href: "/admin/play-and-learn/milestones/m4",
            icon: Sparkles,
          },
          {
            title: "Student Progress",
            href: "/admin/play-and-learn/student-progress",
            icon: TrendingUp,
          },
        ],
      },
    ],
  },
  {
    title: "Store",
    items: [
      {
        title: "Package Store",
        href: "/admin/package-store",
        icon: Package,
      },
      {
        title: "Subscription Hub",
        href: "/admin/subscription-hub",
        icon: Receipt,
        children: [
          {
            title: "Created Packages",
            href: "/admin/subscription-hub/created-packages",
            icon: Package,
          },
          {
            title: "CEFR",
            href: "/admin/subscription-hub/cefr",
            icon: Languages,
          },
          {
            title: "CILS",
            href: "/admin/subscription-hub/cils",
            icon: BadgeCheck,
          },
        ],
      },
      {
        title: "Billing",
        href: "/admin/billing/reconciliation",
        icon: CreditCard,
        children: [
          {
            title: "Reconciliation",
            href: "/admin/billing/reconciliation",
            icon: CreditCard,
          },
        ],
      },
      {
        title: "CV Service Dashboard",
        href: "/admin/cv-service",
        icon: Briefcase,
      },
    ],
  },
  {
    title: "Community",
    items: [
      {
        title: "Webinar Directory",
        href: "/admin/webinar-directory",
        icon: Package,
      },
      {
        title: "User Directory",
        href: "/admin/user-directory",
        icon: UserRound,
      },
      {
        title: "Device Requests",
        href: "/admin/device-requests",
        icon: Smartphone,
      },
      {
        title: "League & Gamification",
        href: "/admin/league-gamification",
        icon: Trophy,
      },
      {
        title: "Reports & Moderation",
        href: "/admin/reports-moderation",
        icon: ShieldAlert,
        children: [
          {
            title: "User Reports",
            href: "/admin/reports-moderation",
            icon: UserRoundX,
          },
          {
            title: "AI Reports",
            href: "/admin/reports-moderation/ai-reports",
            icon: Bot,
          },
        ],
      },
    ],
  },
  {
    title: "Utilities",
    items: [
      {
        title: "Influencer Hub",
        href: "/admin/influencer-hub",
        icon: Network,
      },
      {
        title: "Notification",
        href: "/admin/notification-management",
        icon: Bell,
      },
      {
        title: "App Update Management",
        href: "/admin/app-update-management",
        icon: Smartphone,
      },
      {
        title: "Analytics",
        href: "/admin/analytics",
        icon: ChartNoAxesColumn,
      },
    ],
  },
];
