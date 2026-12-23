import {
  Check,
  Factory,
  Mic,
  Play,
  Sparkles,
  Star,
  Store,
  Utensils,
} from "lucide-react";

/*
 * Small pictures for the app feature cards. Each one shows what the feature
 * does and takes its colour from the card's --tone. They are decoration only.
 */

const sheet = "rounded-xl bg-white shadow-[0_6px_18px_rgba(18,36,10,0.10)]";

export function CourseVisual({ levels = ["A0", "A1", "A2"] }) {
  return (
    <div className="flex w-full max-w-[210px] items-center">
      {levels.map((level, index) => (
        <div className={index ? "flex flex-1 items-center" : ""} key={level}>
          {index > 0 && <span className="h-1 flex-1 bg-[var(--tone)]" />}
          <span
            className={`grid size-12 place-items-center rounded-full text-base font-extrabold sm:size-14 sm:text-lg ${
              index === levels.length - 1
                ? "bg-[var(--tone)] text-white"
                : "border-[3px] border-[var(--tone)] bg-white text-[var(--tone)]"
            }`}
          >
            {level}
          </span>
        </div>
      ))}
    </div>
  );
}

export function CvVisual() {
  return (
    <div className="relative h-full w-[104px] self-end sm:w-[124px]">
      <div
        className={`absolute inset-x-0 bottom-0 top-5 rotate-6 rounded-b-none ${sheet}`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 top-5 overflow-hidden rounded-b-none ${sheet}`}
      >
        <div className="flex items-center gap-2 bg-[var(--tone)] p-2.5">
          <span className="size-6 rounded-full bg-white sm:size-7" />
          <span className="flex-1 space-y-1">
            <span className="block h-1.5 w-4/5 rounded-full bg-white" />
            <span className="block h-1 w-1/2 rounded-full bg-white/70" />
          </span>
        </div>
        <div className="space-y-1.5 p-2.5">
          <span className="block h-1.5 w-2/5 rounded-full bg-[var(--tone)]" />
          <span className="block h-1 rounded-full bg-[#D5DAD1]" />
          <span className="block h-1 w-4/5 rounded-full bg-[#D5DAD1]" />
          <span className="block h-1.5 w-1/3 rounded-full bg-[var(--tone)]" />
          <span className="block h-1 rounded-full bg-[#D5DAD1]" />
        </div>
      </div>
    </div>
  );
}

export function CareerVisual() {
  return (
    <div className="flex items-center">
      {[Utensils, Factory, Store].map((Icon, index) => (
        <span
          className={`grid size-12 place-items-center rounded-full border-[3px] border-white shadow-[0_6px_18px_rgba(18,36,10,0.12)] sm:size-16 ${
            index === 1
              ? "z-10 scale-110 bg-[var(--tone)] text-white"
              : "bg-white text-[var(--tone)]"
          } ${index ? "-ml-2" : ""}`}
          key={index}
        >
          <Icon className="size-5 sm:size-7" strokeWidth={1.8} />
        </span>
      ))}
    </div>
  );
}

export function VerbsVisual() {
  return (
    <div className={`px-4 py-3 text-center sm:px-6 ${sheet}`} lang="it">
      <span className="block text-xl font-extrabold text-[var(--tone)] sm:text-2xl">
        essere
      </span>
      <span className="mt-1 block whitespace-nowrap text-xs font-semibold text-[#55634D] sm:text-sm">
        sono · sei · è
      </span>
    </div>
  );
}

export function SurvivalVisual() {
  return (
    <div className="grid gap-2 text-xs font-bold sm:text-sm">
      <span
        className="w-fit whitespace-nowrap rounded-2xl rounded-bl-sm bg-[var(--tone)] px-3 py-2 text-white sm:px-4"
        lang="it"
      >
        Quanto costa?
      </span>
      <span className="ml-4 w-fit whitespace-nowrap rounded-2xl rounded-br-sm bg-white px-3 py-2 shadow-[0_6px_18px_rgba(18,36,10,0.10)] sm:ml-10 sm:px-4">
        এটার দাম কত?
      </span>
    </div>
  );
}

const waveHeights = [30, 55, 85, 60, 100, 70, 45, 75, 35];

/** The road from A0 to A1. */
export function StarterVisual() {
  return (
    <div className="grid w-full max-w-[140px]">
      <CourseVisual levels={["A0", "A1"]} />
    </div>
  );
}

export function ListeningVisual() {
  return (
    <div className="flex h-14 items-center gap-3 sm:h-16 sm:gap-4">
      <span className="grid size-11 place-items-center rounded-full bg-[var(--tone)] text-white sm:size-14">
        <Play className="ml-0.5 size-4 sm:size-5" fill="currentColor" />
      </span>
      <span className="flex h-full items-center gap-1 sm:gap-1.5">
        {waveHeights.map((height, index) => (
          <span
            className="w-1 rounded-full bg-[var(--tone)] sm:w-1.5"
            key={index}
            style={{ height: `${height}%` }}
          />
        ))}
      </span>
    </div>
  );
}

export function SpeakingVisual() {
  return (
    <div className="flex items-end gap-3">
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--tone)] text-white">
        <Mic className="size-6" />
      </span>
      <span
        className="mb-6 whitespace-nowrap rounded-2xl rounded-bl-sm bg-white px-3 py-2.5 text-[15px] font-bold shadow-[0_6px_18px_rgba(18,36,10,0.10)]"
        lang="it"
      >
        Mi chiamo Rafi.
      </span>
    </div>
  );
}

export function ExamVisual() {
  return (
    <div className={`w-[116px] space-y-2 p-3 sm:w-[150px] ${sheet}`}>
      {["A", "B", "C"].map((option, index) => (
        <span className="flex items-center gap-2" key={option}>
          <span
            className={`grid size-5 place-items-center rounded-full text-[10px] font-extrabold ${
              index === 1
                ? "bg-[var(--tone)] text-white"
                : "border-2 border-[#D5DAD1] text-[#55634D]"
            }`}
          >
            {index === 1 ? <Check size={12} strokeWidth={3.5} /> : option}
          </span>
          <span
            className={`h-1.5 rounded-full ${
              index === 1 ? "w-3/5 bg-[var(--tone)]" : "w-1/2 bg-[#D5DAD1]"
            }`}
          />
        </span>
      ))}
    </div>
  );
}

export function LevelVisual() {
  return (
    <div className="flex items-end gap-1.5 text-[11px] font-extrabold sm:gap-2 sm:text-xs">
      {["A1", "A2", "B1", "B2"].map((level, index) => (
        <span className="grid justify-items-center gap-1" key={level}>
          <span
            className={`w-6 rounded-md sm:w-8 ${
              index < 2 ? "bg-[var(--tone)]" : "bg-white"
            }`}
            style={{ height: `${24 + index * 14}px` }}
          />
          {level}
        </span>
      ))}
    </div>
  );
}

export function PlayVisual() {
  return (
    <div className="flex items-center gap-1.5 text-[var(--tone)] sm:gap-3">
      <span className="grid size-9 translate-y-3 place-items-center rounded-2xl bg-white shadow-[0_6px_18px_rgba(18,36,10,0.10)] sm:size-12">
        <Star className="size-5" fill="currentColor" />
      </span>
      <span className="grid size-12 -translate-y-1 place-items-center rounded-2xl bg-[var(--tone)] text-white sm:size-16">
        <Sparkles className="size-6 sm:size-7" />
      </span>
      <span className="grid size-9 translate-y-3 place-items-center rounded-2xl bg-white shadow-[0_6px_18px_rgba(18,36,10,0.10)] sm:size-12">
        <Star className="size-5" />
      </span>
    </div>
  );
}
