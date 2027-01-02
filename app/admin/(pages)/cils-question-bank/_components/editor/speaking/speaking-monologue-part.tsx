"use client";

import { FolderOpen, Mic, Timer } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledField from "@/components/UI/inputs/labeled-field";
import LabeledTextarea from "@/components/UI/inputs/labeled-textarea";
import type { MonologueContent } from "@/types/cils-exam/question-set.type";

import { changeItem, useSetForm } from "../../../_hooks/use-set-form";
import { formatClock } from "../../../_utils/clock.util";
import { toLetter } from "../../../_utils/set-problem.util";
import NumberField from "../shared/number-field";
import SectionCard from "../shared/section-card";
import SubCard from "../shared/sub-card";

const DEFAULT_SECONDS = 90;
const SPEAKING_PRESETS = [60, DEFAULT_SECONDS, 120];

const SpeakingMonologuePart = () => {
  const { content, update } = useSetForm<MonologueContent>();
  const { speakingSeconds, prepSeconds, topics } = content;
  const limit = `${formatClock(speakingSeconds)} (${speakingSeconds}s)`;

  const setField = <K extends keyof MonologueContent>(name: K, value: MonologueContent[K]) =>
    update((current) => ({ ...current, [name]: value }));

  const changeTopic = (index: number, patch: Partial<MonologueContent["topics"][number]>) =>
    update((current) => ({ ...current, topics: changeItem(current.topics, index, patch) }));

  return (
    <SectionCard
      icon={Mic}
      title="Part 2: Monologue Scenarios & Timing"
      badge="CILS A2 · Prova 2"
      subtitle="Set up two custom monologue scenario options for the candidate and configure the speaking time limit."
      meta={`2 Custom Options · ${limit}`}
    >
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <SubCard
          icon={FolderOpen}
          title="Custom Monologue Scenario Options"
          badge={<ToneBadge tone="lime">2 Options</ToneBadge>}
        >
          <LabeledField
            label="Candidate Instruction Header (Italian)"
            value={content.instructions}
            onChange={(event) => setField("instructions", event.target.value)}
          />
          <div className="grid gap-3 md:grid-cols-2">
            {topics.map((topic, index) => (
              <div key={index} className="space-y-3 rounded-2xl border border-[#DDE3DD] bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-2 text-xs font-bold text-[#202420]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2E5A12] text-[10px] text-white">
                      {index + 1}
                    </span>
                    Scenario Option {index + 1}
                  </p>
                  <ToneBadge tone={index === 0 ? "lime" : "gray"}>Argomento {toLetter(index)}</ToneBadge>
                </div>
                <LabeledField
                  label={`Option ${index + 1} Title`}
                  value={topic.title}
                  onChange={(event) => changeTopic(index, { title: event.target.value })}
                />
                <LabeledTextarea
                  label={`Option ${index + 1} Scenario Setup`}
                  rows={5}
                  value={topic.prompt}
                  onChange={(event) => changeTopic(index, { prompt: event.target.value })}
                />
              </div>
            ))}
          </div>
        </SubCard>

        <SubCard icon={Timer} title="Speaking Limit" badge={<ToneBadge tone="lime">{limit}</ToneBadge>}>
          <NumberField
            label="Speaking Time Limit"
            suffix="sec"
            value={speakingSeconds}
            onChange={(value) => setField("speakingSeconds", value)}
          />
          <div className="flex flex-wrap gap-2">
            {SPEAKING_PRESETS.map((seconds) => (
              <button
                key={seconds}
                type="button"
                aria-pressed={seconds === speakingSeconds}
                onClick={() => setField("speakingSeconds", seconds)}
                className={`h-7 rounded-full border px-3 text-[11px] font-bold ${
                  seconds === speakingSeconds
                    ? "border-[#7CC94A] bg-[#C8F5A0] text-[#2E5A12]"
                    : "border-[#DDE3DD] bg-white text-[#3A433C] hover:bg-[#F4F7F4]"
                }`}
              >
                {seconds}s{seconds === DEFAULT_SECONDS && " (Default)"}
              </button>
            ))}
          </div>
          <NumberField
            label="Optional Prep Time"
            suffix="sec"
            value={prepSeconds}
            onChange={(value) => setField("prepSeconds", value)}
          />
          <p className="text-xs text-[#657069]">
            Candidates choose 1 of the 2 custom scenarios and record a single continuous monologue within the configured
            speaking limit.
          </p>
        </SubCard>
      </div>
    </SectionCard>
  );
};

export default SpeakingMonologuePart;
