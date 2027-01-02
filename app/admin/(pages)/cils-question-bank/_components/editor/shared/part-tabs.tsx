"use client";

import { LucideIcon } from "lucide-react";

export interface EditorPart {
  id: string;
  title: string;
  subtitle: string;
  /** Shown only for the open part. */
  countLabel?: string;
  icon: LucideIcon;
}

interface PartTabsProps {
  parts: EditorPart[];
  activeId: string;
  /** A saved set always stays in its own part. */
  locked: boolean;
  onChange: (id: string) => void;
}

const PartTabs = ({ parts, activeId, locked, onChange }: PartTabsProps) => {
  return (
    <div className="grid gap-2 rounded-3xl border border-[#EEF1EE] bg-white p-2 shadow-sm md:grid-cols-2">
      {parts.map((part) => {
        const Icon = part.icon;
        const isActive = part.id === activeId;

        return (
          <button
            key={part.id}
            type="button"
            disabled={locked && !isActive}
            onClick={() => onChange(part.id)}
            className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition disabled:cursor-not-allowed disabled:opacity-50 ${
              isActive ? "bg-[#2E5A12] text-white" : "text-[#202420] hover:bg-[#F4F7F4]"
            }`}
          >
            <span className="flex items-center gap-3">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  isActive ? "bg-[#B5F27A] text-[#1F3D0C]" : "bg-[#EEF0EE] text-[#3A433C]"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-sm font-bold">{part.title}</span>
                <span className={`block text-[11px] ${isActive ? "text-white/75" : "text-[#657069]"}`}>
                  {part.subtitle}
                </span>
              </span>
            </span>
            {part.countLabel && (
              <span className="whitespace-nowrap rounded-full bg-[#B5F27A] px-2.5 py-1 text-[10px] font-bold uppercase text-[#1F3D0C]">
                Active · {part.countLabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default PartTabs;
