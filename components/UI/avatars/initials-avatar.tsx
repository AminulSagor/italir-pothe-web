export type AvatarTone = "lime" | "orange" | "red" | "gray";

interface InitialsAvatarProps {
  initials: string;
  tone?: AvatarTone;
  size?: "sm" | "md";
}

const toneClasses: Record<AvatarTone, string> = {
  lime: "bg-[#C8F5A0] text-[#2E5A12]",
  orange: "bg-[#FDE2CC] text-[#B45309]",
  red: "bg-[#FDE2E0] text-[#B42318]",
  gray: "bg-[#EEF0EE] text-[#4B5563]",
};

const InitialsAvatar = ({
  initials,
  tone = "lime",
  size = "sm",
}: InitialsAvatarProps) => {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full font-bold ${
        size === "sm" ? "h-8 w-8 text-[11px]" : "h-11 w-11 text-sm"
      } ${toneClasses[tone]}`}
    >
      {initials}
    </span>
  );
};

export default InitialsAvatar;
