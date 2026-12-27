import {
  ClipboardCheck,
  Coffee,
  Landmark,
  Lock,
  ShoppingBasket,
  Store,
  TrainFront,
  UtensilsCrossed,
  BookOpen,
  Apple,
} from "lucide-react";

import type { PlayLearnMilestone, PlayLearnRegion } from "@/types/play-and-learn/milestone-map.type";

const reservedSlot = (id: string, sequence: number): PlayLearnMilestone => ({
  id,
  sequence,
  title: "Unconfigured",
  description: "Reserved slot awaiting title, scenario icon, and content setup.",
  items: 0,
  configured: false,
  icon: Lock,
  iconName: "lock",
});

export const PLAY_LEARN_REGIONS: PlayLearnRegion[] = [
  {
    id: "r1",
    order: 1,
    theme: "Dining",
    title: "Al Bar & Tavola",
    category: "Dining & Food",
    capacity: 3,
    status: "live",
    icon: UtensilsCrossed,
    iconName: "utensils_crossed",
    milestones: [
      {
        id: "m1",
        sequence: 1,
        title: "Café & Chat",
        description: "Ordering espresso, pastries, and polite counter requests.",
        items: 320,
        configured: true,
        icon: Coffee,
        iconName: "coffee",
      },
      {
        id: "m2",
        sequence: 2,
        title: "Trattoria Menu",
        description: "Reading daily specials, dietary notes, and splitting the bill.",
        items: 296,
        configured: true,
        icon: BookOpen,
        iconName: "book_open",
      },
      {
        id: "m3",
        sequence: 3,
        title: "Mercato Rionale",
        description: "Weights per kilo, fresh produce, and friendly market banter.",
        items: 264,
        configured: true,
        icon: Apple,
        iconName: "apple",
      },
    ],
  },
  {
    id: "r2",
    order: 2,
    theme: "Transit",
    title: "In Stazione & Viaggi",
    category: "Travel & Transit",
    capacity: 3,
    status: "live",
    icon: TrainFront,
    iconName: "train_front",
    milestones: [
      {
        id: "m4",
        sequence: 4,
        title: "Train Tickets",
        description: "Platforms, validating tickets, and station announcements.",
        items: 348,
        configured: true,
        icon: TrainFront,
        iconName: "train_front",
      },
      reservedSlot("m5", 5),
      reservedSlot("m6", 6),
    ],
  },
  {
    id: "r3",
    order: 3,
    theme: "Civic Life",
    title: "In Comune & Casa",
    category: "Civic & Docs",
    capacity: 2,
    status: "live",
    icon: Landmark,
    iconName: "landmark",
    milestones: [
      {
        id: "m7",
        sequence: 7,
        title: "Comune & Permesso",
        description: "Post office kit, Questura appointments, and residency forms.",
        items: 312,
        configured: true,
        icon: ClipboardCheck,
        iconName: "clipboard_check",
      },
      reservedSlot("m8", 8),
    ],
  },
];

export const DRAFT_REGION: PlayLearnRegion = {
  id: "draft",
  order: 4,
  theme: "Shopping & Markets",
  title: "Mercato & Botteghe",
  category: "Shopping & Markets",
  capacity: 3,
  status: "draft",
  icon: Store,
  iconName: "storefront",
  milestones: [
    {
      id: "draft-1",
      sequence: 1,
      title: "Al Mercato Rionale",
      description:
        "Practice asking for fresh produce by weight, comparing prices per kilo, and paying at neighborhood market stalls.",
      items: 0,
      configured: true,
      icon: ShoppingBasket,
      iconName: "shopping_basket",
    },
    reservedSlot("draft-2", 2),
    reservedSlot("draft-3", 3),
  ],
};

export const PLAY_LEARN_TOTAL_ITEMS = 2884;
