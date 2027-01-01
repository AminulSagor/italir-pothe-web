import { notFound } from "next/navigation";

import { isPlayLearnSkill } from "@/constant/play-and-learn.constant";

import QuestionEditorView from "../../../../_components/editor/question-editor-view";

interface EditQuestionPageProps {
  params: Promise<{ milestoneId: string; skill: string; questionId: string }>;
}

const EditQuestionPage = async ({ params }: EditQuestionPageProps) => {
  const { milestoneId, skill, questionId } = await params;

  if (!isPlayLearnSkill(skill)) notFound();

  return <QuestionEditorView key={questionId} milestoneId={milestoneId} skill={skill} questionId={questionId} />;
};

export default EditQuestionPage;
