import LabeledField from "@/components/UI/inputs/labeled-field";
import type { StoreProductIds } from "@/types/subscription-hub/credit-pricing.type";

interface StoreProductFieldsProps {
  value: StoreProductIds;
  onChange: (value: StoreProductIds) => void;
}

const StoreProductFields = ({ value, onChange }: StoreProductFieldsProps) => (
  <div className="mt-3 grid gap-3 sm:grid-cols-2">
    <LabeledField
      label="Google Play Product ID"
      placeholder="Not on sale on Android"
      value={value.googleProductId ?? ""}
      onChange={(event) => onChange({ googleProductId: event.target.value })}
    />
    <LabeledField
      label="App Store Product ID"
      placeholder="Not on sale on iPhone"
      value={value.appleProductId ?? ""}
      onChange={(event) => onChange({ appleProductId: event.target.value })}
    />
  </div>
);

export default StoreProductFields;
