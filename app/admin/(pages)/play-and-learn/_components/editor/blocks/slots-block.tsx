"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Image as ImageIcon } from "lucide-react";

import type { EditorSlot } from "@/types/play-and-learn/question-editor.type";

import AudioBlock from "./audio-block";

interface SlotsBlockProps {
  media: "audio" | "image";
  columns: 2 | 3 | 4;
  slots: EditorSlot[];
}

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
};

const ImageDrop = ({ title }: { title: string }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        setLoaded(true);
        toast.success(`${title} image attached`);
      }}
      className={`flex w-full flex-col items-center gap-1 rounded-xl border-2 border-dashed px-3 py-4 text-center ${
        loaded ? "border-[#2E5A12] bg-[#EEFBE3]" : "border-[#CFD8CF] bg-[#FAFBFA] hover:border-[#2E5A12]"
      }`}
    >
      <ImageIcon className="h-4 w-4 text-[#2E5A12]" />
      <span className="text-[11px] font-bold text-[#202420]">{loaded ? "scene.webp attached" : `Drop ${title} image or browse`}</span>
      <span className="text-[10px] text-[#657069]">PNG, JPG, or WEBP</span>
    </button>
  );
};

const SlotsBlock = ({ media, columns, slots }: SlotsBlockProps) => {
  const [items, setItems] = useState(slots);

  const update = (id: string, patch: Partial<EditorSlot>) =>
    setItems((current) => current.map((slot) => (slot.id === id ? { ...slot, ...patch } : slot)));

  return (
    <div className={`grid gap-3 ${columnClasses[columns]}`}>
      {items.map((slot) => {
        const isLoaded = Boolean(slot.fileName);

        return (
          <div
            key={slot.id}
            className={`space-y-2 rounded-2xl border p-3 ${
              isLoaded ? "border-2 border-[#2E5A12] bg-[#EEFBE3]" : "border-[#E4E9E4] bg-white"
            }`}
          >
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide">
              <span className="text-[#202420]">{slot.title}</span>
              <span className="text-[#657069]">{slot.zone}</span>
            </div>
            {media === "audio" ? (
              <AudioBlock compact label={`Drop audio for ${slot.title.split(" ·")[0]}`} fileName={slot.fileName} meta="0:03" />
            ) : (
              <ImageDrop title={slot.title} />
            )}
            <label className="block space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">{slot.captionLabel}</span>
              <input
                value={slot.caption}
                onChange={(event) => update(slot.id, { caption: event.target.value })}
                placeholder={`Enter ${slot.captionLabel.toLowerCase()}...`}
                className="h-8 w-full rounded-lg border border-[#DDE3DD] bg-white px-2.5 text-xs outline-none focus:border-[#2E5A12]"
              />
            </label>
            {slot.secondaryLabel && (
              <label className="block space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">{slot.secondaryLabel}</span>
                <input
                  value={slot.secondary ?? ""}
                  onChange={(event) => update(slot.id, { secondary: event.target.value })}
                  className="h-8 w-full rounded-lg border border-[#DDE3DD] bg-white px-2.5 text-xs outline-none focus:border-[#2E5A12]"
                />
              </label>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SlotsBlock;
