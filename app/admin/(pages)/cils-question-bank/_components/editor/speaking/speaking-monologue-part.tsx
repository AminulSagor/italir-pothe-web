"use client";

import { CirclePlus, Mic, Timer } from "lucide-react";

import ToneBadge from "@/components/UI/badges/tone-badge";
import LabeledField from "@/components/UI/inputs/labeled-field";
import type { MonologueTopic } from "@/types/cils-exam/editor.type";

import SectionCard from "../shared/section-card";

interface SpeakingMonologuePartProps {
  topics: MonologueTopic[];
  onTopicChange: (id: string, patch: Partial<MonologueTopic>) => void;
  onTopicAdd: () => void;
}

const SpeakingMonologuePart = ({ topics, onTopicChange, onTopicAdd }: SpeakingMonologuePartProps) => {
  return (
    <SectionCard
      icon={Mic}
      title="Part 2: Solo Monologue Topics"
      badge="CILS A2 · Prova 2"
      subtitle="Define monologue topics with guiding points and target speaking duration."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {topics.map((topic, index) => (
          <div key={topic.id} className="space-y-3 rounded-2xl border border-[#E4E9E4] bg-[#F7F9F6] p-4">
            <div className="flex items-center justify-between">
              <ToneBadge tone="lime">Topic {index + 1}</ToneBadge>
              <span className="flex items-center gap-1 text-xs font-semibold text-[#3F7A12]">
                <Timer className="h-3.5 w-3.5" />
                {topic.duration} · {topic.level}
              </span>
            </div>
            <LabeledField
              label="Topic Title (Italian)"
              value={topic.title}
              onChange={(event) => onTopicChange(topic.id, { title: event.target.value })}
            />
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wide text-[#3A433C]">
                Guiding Points
              </p>
              {topic.points.map((point, pointIndex) => (
                <div key={`${topic.id}-p${pointIndex}`} className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2E5A12] text-[10px] font-bold text-white">
                    {pointIndex + 1}
                  </span>
                  <input
                    value={point}
                    onChange={(event) =>
                      onTopicChange(topic.id, {
                        points: topic.points.map((item, i) =>
                          i === pointIndex ? event.target.value : item,
                        ),
                      })
                    }
                    className="h-9 w-full rounded-xl border border-[#DDE3DD] bg-white px-3 text-xs outline-none focus:border-[#2E5A12]"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center">
        <button
          type="button"
          onClick={onTopicAdd}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#B9C9AE] bg-[#F7F9F6] px-5 text-xs font-bold hover:bg-[#EEF3EA]"
        >
          <CirclePlus className="h-4 w-4" />
          Add Topic
        </button>
      </div>
    </SectionCard>
  );
};

export default SpeakingMonologuePart;
