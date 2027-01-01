import { notFound } from "next/navigation";

import { isPlayLearnSkill } from "@/constant/play-and-learn.constant";

import QuestionEditorView from "../../../../_components/editor/question-editor-view";

interface CreateQuestionPageProps {
  params: Promise<{ milestoneId: string; skill: string }>;
  searchParams: Promise<{ type?: string }>;
}

const CreateQuestionPage = async ({ params, searchParams }: CreateQuestionPageProps) => {
  const [{ milestoneId, skill }, { type }] = await Promise.all([params, searchParams]);

  if (!isPlayLearnSkill(skill)) notFound();

  return <QuestionEditorView key={skill} milestoneId={milestoneId} skill={skill} typeId={type} />;
};

export default CreateQuestionPage;
