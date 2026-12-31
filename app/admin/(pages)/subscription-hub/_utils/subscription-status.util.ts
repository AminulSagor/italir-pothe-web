import type { BadgeTone } from "@/components/UI/badges/tone-badge";
import type { AvatarTone } from "@/components/UI/avatars/initials-avatar";
import type { SubscriptionStatus } from "@/types/subscription-hub/subscription.type";

export const subscriptionStatusLabel: Record<SubscriptionStatus, string> = {
  active: "Active",
  refunded: "Refunded",
  refund_requested: "Request for Refund",
};

export const subscriptionStatusTone: Record<SubscriptionStatus, BadgeTone> = {
  active: "lime",
  refunded: "orange",
  refund_requested: "red",
};

export const subscriptionAvatarTone: Record<SubscriptionStatus, AvatarTone> = {
  active: "lime",
  refunded: "orange",
  refund_requested: "red",
};

export const formatCredits = (credits: number): string =>
  `${credits} ${credits === 1 ? "Credit" : "Credits"}`;
