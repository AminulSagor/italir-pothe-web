import type { BadgeTone } from "@/components/UI/badges/tone-badge";
import type { AvatarTone } from "@/components/UI/avatars/initials-avatar";
import type { SubscriptionStatus } from "@/types/subscription-hub/subscription.type";

export const subscriptionStatusTone: Record<SubscriptionStatus, BadgeTone> = {
  active: "lime",
  due: "red",
  canceled: "gray",
  refunded: "orange",
};

export const subscriptionAvatarTone: Record<SubscriptionStatus, AvatarTone> = {
  active: "lime",
  due: "red",
  canceled: "gray",
  refunded: "orange",
};
