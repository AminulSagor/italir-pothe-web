"use client";

import QRCode from "qrcode";
import Image from "next/image";
import { useEffect, useState } from "react";

interface AudioQrCodeProps {
  value: string;
  className?: string;
  size?: number;
}

export function AudioQrCode({ value, className = "", size = 240 }: AudioQrCodeProps) {
  const [source, setSource] = useState("");

  useEffect(() => {
    let active = true;
    void QRCode.toDataURL(value, {
      width: size,
      margin: 2,
      color: { dark: "#063B1D", light: "#FFFFFF" },
      errorCorrectionLevel: "H",
    }).then((result) => {
      if (active) setSource(result);
    });
    return () => {
      active = false;
    };
  }, [size, value]);

  if (!source) {
    return <div className={`animate-pulse rounded-2xl bg-[#EAF4EA] ${className}`} />;
  }

  return (
    <Image
      alt="Scannable public audio QR code"
      className={className}
      height={size}
      src={source}
      unoptimized
      width={size}
    />
  );
}

export async function downloadQrCode(value: string, fileName: string): Promise<void> {
  const source = await QRCode.toDataURL(value, {
    width: 1000,
    margin: 3,
    color: { dark: "#063B1D", light: "#FFFFFF" },
    errorCorrectionLevel: "H",
  });
  const anchor = document.createElement("a");
  anchor.href = source;
  anchor.download = fileName;
  anchor.click();
}
