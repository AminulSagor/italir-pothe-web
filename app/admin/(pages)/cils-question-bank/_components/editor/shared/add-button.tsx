import { CirclePlus } from "lucide-react";

interface AddButtonProps {
  label: string;
  disabled?: boolean;
  onClick: () => void;
}

const AddButton = ({ label, disabled, onClick }: AddButtonProps) => (
  <div className="flex justify-center">
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#B9C9AE] bg-[#F7F9F6] px-5 text-xs font-bold text-[#202420] hover:bg-[#EEF3EA] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <CirclePlus className="h-4 w-4" />
      {label}
    </button>
  </div>
);

export default AddButton;
