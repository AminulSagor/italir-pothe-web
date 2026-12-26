"use client";

import { useState } from "react";
import { FileText, Shuffle } from "lucide-react";

import { readingEditorMock } from "@/mock/cils-exam/editor.mock";

import { useEditableList } from "../../../_hooks/use-editable-list";
import EditorShell from "../shared/editor-shell";
import ReadingClozePart from "./reading-cloze-part";
import ReadingMatchingPart from "./reading-matching-part";

type ReadingPart = "cloze" | "matching";

const ReadingEditor = () => {
  const [part, setPart] = useState<ReadingPart>("cloze");
  const [passageTitle, setPassageTitle] = useState(readingEditorMock.passageTitle);
  const [passage, setPassage] = useState(readingEditorMock.passage);
  const [distractors, setDistractors] = useState(readingEditorMock.distractors);
  const blanks = useEditableList(readingEditorMock.blanks);
  const texts = useEditableList(readingEditorMock.texts);

  return (
    <EditorShell
      skill="reading"
      title="Reading Runner Question Bank"
      description="Manage the Part 1 (Cloze Passage) Italian reading text, numbered blanks and distractor words, plus Part 2 text matching."
      breadcrumb={part === "cloze" ? "Part 1: Cloze Passage" : "Part 2: Text Matching"}
      activePart={part}
      onPartChange={(id) => setPart(id as ReadingPart)}
      parts={[
        {
          id: "cloze",
          title: "Part 1 · Cloze Passage",
          subtitle: "Blanks & word selection bank",
          countLabel: `${blanks.items.length} blanks`,
          icon: FileText,
        },
        {
          id: "matching",
          title: "Part 2 · Text Matching",
          subtitle: "Notices matched to A–H keys",
          countLabel: `${texts.items.length} texts`,
          icon: Shuffle,
        },
      ]}
    >
      {part === "cloze" ? (
        <ReadingClozePart
          passageTitle={passageTitle}
          passage={passage}
          blanks={blanks.items}
          distractors={distractors}
          onTitleChange={setPassageTitle}
          onPassageChange={setPassage}
          onBlankChange={blanks.update}
          onDistractorChange={(index, value) =>
            setDistractors((current) => current.map((word, i) => (i === index ? value : word)))
          }
          onDistractorRemove={(index) =>
            setDistractors((current) => current.filter((_, i) => i !== index))
          }
          onDistractorAdd={() => setDistractors((current) => [...current, ""])}
        />
      ) : (
        <ReadingMatchingPart
          texts={texts.items}
          continuations={readingEditorMock.continuations}
          onTextChange={texts.update}
          onTextRemove={texts.remove}
          onTextAdd={() => texts.add({ id: `t-${Date.now()}`, prompt: "", key: "A" })}
        />
      )}
    </EditorShell>
  );
};

export default ReadingEditor;
