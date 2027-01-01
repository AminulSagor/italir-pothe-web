export const INPUT_CLASSES =
  "w-full min-w-0 rounded-xl border border-[#C1C9B6] bg-[#F3F4F3] px-3 text-sm text-[#1A1C1C] outline-none placeholder:text-[#8B9484] focus:border-[#1E4F00] focus:bg-white";

/** Input inside a grey or green row. */
export const ROW_INPUT_CLASSES =
  "h-9 w-full min-w-0 flex-1 rounded-lg border border-[#C1C9B6] bg-white px-3 text-sm text-[#1A1C1C] outline-none placeholder:text-[#8B9484] focus:border-[#1E4F00]";

export const getRowClasses = (isCorrect: boolean): string =>
  isCorrect ? "border-2 border-[#1E4F00] bg-[#DDF9CD]" : "border border-[#C1C9B6] bg-[#F3F4F3]";
