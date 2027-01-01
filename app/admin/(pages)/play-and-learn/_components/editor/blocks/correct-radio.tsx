interface CorrectRadioProps {
  checked: boolean;
  label: string;
  onSelect: () => void;
}

const CorrectRadio = ({ checked, label, onSelect }: CorrectRadioProps) => {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      aria-label={label}
      title={label}
      onClick={onSelect}
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
        checked ? "border-[#1E4F00] bg-[#1E4F00]" : "border-[#C1C9B6] bg-white hover:border-[#1E4F00]"
      }`}
    >
      {checked && <span className="h-2 w-2 rounded-full bg-white" />}
    </button>
  );
};

export default CorrectRadio;
