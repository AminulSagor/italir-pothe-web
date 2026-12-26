import { ImageIcon } from "lucide-react";

import type { SectionPreview as SectionPreviewData } from "@/types/cils-exam/submission.type";

interface SectionPreviewProps {
  preview: SectionPreviewData;
}

const letters = ["A", "B", "C", "D"];

const SectionPreview = ({ preview }: SectionPreviewProps) => {
  return (
    <div className="grid gap-3 border-t border-[#EEF1EE] p-4 md:grid-cols-2">
      {preview.choices?.map((item) => {
        const isCorrect = item.studentIndex === item.correctIndex;

        return (
          <div
            key={item.id}
            className={`rounded-xl border p-3 ${
              isCorrect ? "border-[#E4E9E4] bg-white" : "border-[#F5C2BD] bg-[#FFF7F6]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-bold text-[#202420]">{item.question}</p>
              <span
                className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  isCorrect ? "bg-[#C8F5A0] text-[#2E5A12]" : "bg-[#FDE2E0] text-[#B42318]"
                }`}
              >
                {isCorrect ? "✓ Correct" : `✗ Key: ${letters[item.correctIndex]}`}
              </span>
            </div>
            <div className="mt-2 space-y-1">
              {item.options.map((option, index) => {
                const isStudent = index === item.studentIndex;
                const isKey = index === item.correctIndex;
                const tone = isKey
                  ? "bg-[#E3F6D5] text-[#2E5A12] font-semibold"
                  : isStudent
                    ? "bg-[#FDE2E0] text-[#B42318] font-semibold"
                    : "bg-[#F5F7F4] text-[#657069]";

                return (
                  <div
                    key={`${item.id}-${letters[index]}`}
                    className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[11px] ${tone}`}
                  >
                    <span>
                      {letters[index]} · {option}
                    </span>
                    {isStudent && <span className="text-[10px] font-bold">Student Choice</span>}
                    {!isStudent && isKey && <span className="text-[10px] font-bold">Correct Key</span>}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {preview.texts?.map((item) => (
        <div key={item.id} className="rounded-xl border border-[#E4E9E4] bg-white p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase text-[#3A433C]">{item.title}</p>
            <span className="rounded-full bg-[#C8F5A0] px-2 py-0.5 text-[10px] font-bold text-[#2E5A12]">
              {item.wordLabel}
            </span>
          </div>
          {item.hasImage && (
            <div className="mt-2 flex aspect-[16/9] items-center justify-center rounded-lg bg-gradient-to-br from-[#F3E3C7] via-[#E7C9A0] to-[#B8875A] text-white">
              <ImageIcon className="h-8 w-8 opacity-80" />
            </div>
          )}
          <p className="mt-2 rounded-lg bg-[#2E5A12] px-3 py-2 text-[11px] text-white">{item.prompt}</p>
          <p className="mt-2 text-[10px] font-bold uppercase text-[#B45309]">Student Response</p>
          <p className="mt-1 rounded-lg border border-[#E4E9E4] bg-[#F7F9F6] px-3 py-2 text-xs italic text-[#202420]">
            “{item.answer}”
          </p>
        </div>
      ))}
    </div>
  );
};

export default SectionPreview;
