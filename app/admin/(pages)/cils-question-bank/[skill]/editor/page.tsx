import { notFound } from "next/navigation";

import ListeningEditor from "../../_components/editor/listening/listening-editor";
import ReadingEditor from "../../_components/editor/reading/reading-editor";
import SpeakingEditor from "../../_components/editor/speaking/speaking-editor";
import WritingEditor from "../../_components/editor/writing/writing-editor";
import { isCilsSkill } from "../../_utils/skill-param.util";

interface SkillEditorPageProps {
  params: Promise<{
    skill: string;
  }>;
}

const editors = {
  listening: ListeningEditor,
  reading: ReadingEditor,
  writing: WritingEditor,
  speaking: SpeakingEditor,
};

export default async function SkillEditorPage({ params }: SkillEditorPageProps) {
  const { skill } = await params;

  if (!isCilsSkill(skill)) notFound();

  const Editor = editors[skill];

  return <Editor />;
}
