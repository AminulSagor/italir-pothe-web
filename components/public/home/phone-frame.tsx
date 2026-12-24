import Image from "next/image";

interface PhoneFrameProps {
  src: string;
  alt: string;
  height: number;
  priority?: boolean;
  className?: string;
}

/** Shows an app screenshot (700px wide) inside a phone outline. */
export function PhoneFrame({
  src,
  alt,
  height,
  priority = false,
  className = "",
}: PhoneFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-[2.5rem] border-[9px] border-[#0E1C07] bg-[#F5F5F5] ${className}`}
    >
      <Image
        alt={alt}
        className="h-auto w-full"
        height={height}
        priority={priority}
        sizes="(min-width: 640px) 320px, 80vw"
        src={src}
        width={700}
      />
    </div>
  );
}
