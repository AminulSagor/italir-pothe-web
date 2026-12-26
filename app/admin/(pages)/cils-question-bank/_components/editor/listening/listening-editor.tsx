"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CirclePlus, Megaphone, MessagesSquare } from "lucide-react";

import { listeningEditorMock } from "@/mock/cils-exam/editor.mock";
import type { ChoiceQuestion } from "@/types/cils-exam/editor.type";

import { useEditableList } from "../../../_hooks/use-editable-list";
import AudioTrackCard from "../shared/audio-track-card";
import ChoiceQuestionCard from "../shared/choice-question-card";
import EditorShell from "../shared/editor-shell";
import SectionCard from "../shared/section-card";

type ListeningPart = "dialogues" | "announcements";

const createBlank = (kind: ListeningPart, index: number): ChoiceQuestion => ({
  id: `${kind}-${Date.now()}`,
  label: `${kind === "dialogues" ? "Dialogue" : "Announcement"} ${index}`,
  range: "00:00 - 00:00",
  question: "",
  options: kind === "dialogues" ? ["", "", ""] : ["", ""],
  correctIndex: null,
});

const ListeningEditor = () => {
  const [part, setPart] = useState<ListeningPart>("dialogues");
  const [dialogueAudio, setDialogueAudio] = useState(listeningEditorMock.dialogueAudio);
  const [announcementAudio, setAnnouncementAudio] = useState(
    listeningEditorMock.announcementAudio,
  );
  const dialogues = useEditableList(listeningEditorMock.dialogues);
  const announcements = useEditableList(listeningEditorMock.announcements);

  const isDialogues = part === "dialogues";
  const list = isDialogues ? dialogues : announcements;

  const uploadAudio = () => {
    if (isDialogues) setDialogueAudio("cils_a2_parte1_dialoghi_master.mp3");
    else setAnnouncementAudio("cils_a2_parte2_avvisi_master.mp3");
    toast.success("Master audio uploaded");
  };

  return (
    <EditorShell
      skill="listening"
      title="CILS A2 Listening Test Editor"
      description="Manage the Part 1 (Dialogues) master audio track and three-option comprehension questions."
      breadcrumb={isDialogues ? "Part 1: Dialogues Editor" : "Part 2: Announcements Editor"}
      activePart={part}
      onPartChange={(id) => setPart(id as ListeningPart)}
      parts={[
        {
          id: "dialogues",
          title: "Part 1 · Dialogues",
          subtitle: "3-option comprehension items",
          countLabel: `${dialogues.items.length} items`,
          icon: MessagesSquare,
        },
        {
          id: "announcements",
          title: "Part 2 · Announcements",
          subtitle: "2-option public announcement cards",
          countLabel: `${announcements.items.length} cards`,
          icon: Megaphone,
        },
      ]}
    >
      <SectionCard
        icon={isDialogues ? MessagesSquare : Megaphone}
        title={isDialogues ? "Part 1: Dialogues" : "Part 2: Announcements"}
        badge={
          isDialogues
            ? `${dialogues.items.length} items · 3 options each`
            : `${announcements.items.length} cards · 2 options each`
        }
        subtitle={
          isDialogues
            ? "Upload the continuous Part 1 dialogue track and edit the comprehension items."
            : "Upload the shared Part 2 master audio track and configure public announcement options."
        }
        meta={isDialogues ? "12.0 pts total (2.0 / item)" : "12.0 pts total (2.0 / card)"}
      >
        <AudioTrackCard
          title={isDialogues ? "Master Audio Track (Part 1)" : "Master Audio Track (Part 2)"}
          fileName={isDialogues ? dialogueAudio : announcementAudio}
          durationLabel={isDialogues ? "MP3 · 04:18" : "MP3 · 03:45"}
          onUpload={uploadAudio}
        />

        <div className="grid gap-4 lg:grid-cols-2">
          {list.items.map((item) => (
            <ChoiceQuestionCard
              key={item.id}
              item={item}
              questionLabel={isDialogues ? "Question Text" : "Announcement Description / Prompt"}
              optionsLabel={isDialogues ? "3 Options (Select Correct Key)" : "2 Option Fields (Select Correct Key)"}
              onChange={(patch) => list.update(item.id, patch)}
              onDelete={() => list.remove(item.id)}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => list.add(createBlank(part, list.items.length + 1))}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#B9C9AE] bg-[#F7F9F6] px-5 text-xs font-bold text-[#202420] hover:bg-[#EEF3EA]"
          >
            <CirclePlus className="h-4 w-4" />
            {isDialogues ? "Add Dialogue" : "Add Announcement"}
          </button>
        </div>
      </SectionCard>
    </EditorShell>
  );
};

export default ListeningEditor;
