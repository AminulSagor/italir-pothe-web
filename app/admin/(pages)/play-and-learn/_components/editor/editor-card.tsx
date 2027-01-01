"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import type { FormBadge } from "@/types/play-and-learn/question-editor.type";

import { useQuestionForm } from "../../_hooks/use-question-form";
import PlayBadge from "../shared/play-badge";

interface EditorCardProps {
  title: string;
  icon?: LucideIcon;
  badges?: FormBadge[];
  subtitle?: string;
  children: ReactNode;
}

const EditorCard = ({ title, icon: Icon, badges = [], subtitle, children }: EditorCardProps) => {
  const { content } = useQuestionForm();

  return (
    <section className="rounded-3xl border border-[#D7DCD0] bg-white p-5 shadow-sm">
      <div
        className={`flex items-center justify-between gap-3 ${subtitle ? "border-b border-[#D7DCD0] pb-4" : ""}`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          {Icon && (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ADF683] text-[#1E4F00]">
              <Icon className="h-5 w-5" />
            </span>
          )}
          <div className="min-w-0">
            <h2 className="text-base font-bold text-[#1A1C1C]">{title}</h2>
            {subtitle && <p className="mt-0.5 text-xs text-[#41493B]">{subtitle}</p>}
          </div>
        </div>
        {badges.length > 0 && (
          <div className="flex flex-wrap justify-end gap-1.5">
            {badges.map(({ text, tone }, index) => (
              <PlayBadge key={index} tone={tone}>
                {typeof text === "function" ? text(content) : text}
              </PlayBadge>
            ))}
          </div>
        )}
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
};

export default EditorCard;
