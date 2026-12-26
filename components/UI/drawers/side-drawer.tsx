"use client";

import { ReactNode } from "react";
import { X } from "lucide-react";

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

const SideDrawer = ({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: SideDrawerProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex justify-end bg-black/35 backdrop-blur-[2px]" onClick={onClose}>
      <aside
        onClick={(event) => event.stopPropagation()}
        className="flex h-full w-full max-w-[460px] flex-col bg-white shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-[#EEF1EE] px-6 py-5">
          <div>
            <div className="text-lg font-bold text-[#202420]">{title}</div>
            {subtitle && <p className="mt-0.5 text-xs text-[#657069]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDE3DD] text-[#3A433C] hover:bg-[#F4F7F4]"
          >
            <X className="h-4 w-4" />
          </button>
        </header>
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">{children}</div>
        {footer && (
          <footer className="flex items-center justify-between gap-3 border-t border-[#EEF1EE] px-6 py-4">
            {footer}
          </footer>
        )}
      </aside>
    </div>
  );
};

export default SideDrawer;
