"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { ImageIcon, Mail } from "lucide-react";

import { writingEditorMock } from "@/mock/cils-exam/editor.mock";
import type { WritingEditorData } from "@/types/cils-exam/editor.type";

import { useEditableList } from "../../../_hooks/use-editable-list";
import EditorShell from "../shared/editor-shell";
import WritingImagePart from "./writing-image-part";
import WritingMessagesPart from "./writing-messages-part";

type WritingPart = "image" | "messages";

type WritingFields = Omit<WritingEditorData, "messages">;

const WritingEditor = () => {
  const [part, setPart] = useState<WritingPart>("image");
  const [fields, setFields] = useState<WritingFields>(writingEditorMock);
  const messages = useEditableList(writingEditorMock.messages);

  const updateField = <K extends keyof WritingFields>(key: K, value: WritingFields[K]) =>
    setFields((current) => ({ ...current, [key]: value }));

  const addImage = () => {
    updateField("images", [
      ...fields.images,
      { id: `img-${Date.now()}`, fileName: "cils_writing_new_scene.jpg" },
    ]);
    toast.success("Image uploaded");
  };

  return (
    <EditorShell
      skill="writing"
      title={part === "image" ? "Writing Question Bank – Part 1" : "Writing Question Bank – Part 2"}
      description={
        part === "image"
          ? "Create and configure a Part 1 (Image Description) writing prompt, word count limits, model answer key, and grading criteria."
          : "Configure up to three incoming Italian prompt messages, set word count constraints per reply, and define answer keys and scoring rubrics."
      }
      breadcrumb={part === "image" ? "Part 1: Image Description" : "Part 2: 3 Short Messages"}
      publishLabel="Save & Publish Question"
      activePart={part}
      onPartChange={(id) => setPart(id as WritingPart)}
      parts={[
        {
          id: "image",
          title: "Part 1 · Image Description",
          subtitle: "Visual scene prompt & 40–60 word target",
          countLabel: `${fields.minWords}–${fields.maxWords} words`,
          icon: ImageIcon,
        },
        {
          id: "messages",
          title: "Part 2 · 3 Short Messages",
          subtitle: "Incoming prompts & 15–30 word replies",
          countLabel: `${messages.items.length} messages`,
          icon: Mail,
        },
      ]}
    >
      {part === "image" ? (
        <WritingImagePart
          data={fields}
          onChange={updateField}
          onAddImage={addImage}
          onRemoveImage={(id) =>
            updateField(
              "images",
              fields.images.filter((image) => image.id !== id),
            )
          }
        />
      ) : (
        <WritingMessagesPart
          minWords={fields.messageMinWords}
          maxWords={fields.messageMaxWords}
          rubric={fields.messageRubric}
          messages={messages.items}
          onLimitsChange={(min, max) => {
            updateField("messageMinWords", min);
            updateField("messageMaxWords", max);
          }}
          onRubricChange={(value) => updateField("messageRubric", value)}
          onMessageChange={messages.update}
          onMessageRemove={messages.remove}
        />
      )}
    </EditorShell>
  );
};

export default WritingEditor;
