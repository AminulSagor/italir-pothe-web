"use client";

import { useState } from "react";
import { Mic, UsersRound } from "lucide-react";

import { speakingEditorMock } from "@/mock/cils-exam/editor.mock";

import { useEditableList } from "../../../_hooks/use-editable-list";
import EditorShell from "../shared/editor-shell";
import SpeakingMonologuePart from "./speaking-monologue-part";
import SpeakingRoleplayPart from "./speaking-roleplay-part";

type SpeakingPart = "roleplay" | "monologue";

const SpeakingEditor = () => {
  const [part, setPart] = useState<SpeakingPart>("roleplay");
  const roles = useEditableList(speakingEditorMock.roles);
  const topics = useEditableList(speakingEditorMock.topics);

  return (
    <EditorShell
      skill="speaking"
      title={part === "roleplay" ? "Oral Question Bank – Part 1" : "Oral Question Bank – Part 2"}
      description={
        part === "roleplay"
          ? "Create and configure Part 1 (Roleplay Dialogue) scenario prompts for two roles."
          : "Create and configure Part 2 (Solo Monologue) topics with guiding points."
      }
      breadcrumb={part === "roleplay" ? "Part 1: Roleplay" : "Part 2: Monologue"}
      publishLabel="Save & Publish Prompt"
      activePart={part}
      onPartChange={(id) => setPart(id as SpeakingPart)}
      parts={[
        {
          id: "roleplay",
          title: "Part 1 · Roleplay Dialogue",
          subtitle: "Two roleplay scenario prompts",
          countLabel: `${roles.items.length} roles`,
          icon: UsersRound,
        },
        {
          id: "monologue",
          title: "Part 2 · Solo Monologue",
          subtitle: "Guided speaking topics",
          countLabel: `${topics.items.length} topics`,
          icon: Mic,
        },
      ]}
    >
      {part === "roleplay" ? (
        <SpeakingRoleplayPart roles={roles.items} onRoleChange={roles.update} />
      ) : (
        <SpeakingMonologuePart
          topics={topics.items}
          onTopicChange={topics.update}
          onTopicAdd={() =>
            topics.add({
              id: `tp-${Date.now()}`,
              title: "",
              level: "CILS A2",
              duration: "2 min",
              points: ["", "", ""],
            })
          }
        />
      )}
    </EditorShell>
  );
};

export default SpeakingEditor;
