import { redirect } from "next/navigation";

export default function CefrPricingRedirectPage() {
  redirect("/admin/subscription-hub/created-packages/cefr-pricing");
}
