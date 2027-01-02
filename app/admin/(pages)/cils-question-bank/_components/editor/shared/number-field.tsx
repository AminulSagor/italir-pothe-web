import LabeledField from "@/components/UI/inputs/labeled-field";

interface NumberFieldProps {
  label: string;
  suffix: string;
  value: number;
  onChange: (value: number) => void;
}

const NumberField = ({ label, suffix, value, onChange }: NumberFieldProps) => (
  <LabeledField
    label={label}
    type="number"
    min={0}
    suffix={suffix}
    placeholder="0"
    // An empty box instead of 0, so the next digits are not typed after a 0.
    value={value || ""}
    onChange={(event) => onChange(Number(event.target.value) || 0)}
  />
);

export default NumberField;
