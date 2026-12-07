import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Briefcase,
  ChartNoAxesColumn,
  ClipboardCheck,
  CreditCard,
  GraduationCap,
  Headphones,
  LayoutDashboard,
  Network,
  Package,
  ShieldAlert,
  Smartphone,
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
