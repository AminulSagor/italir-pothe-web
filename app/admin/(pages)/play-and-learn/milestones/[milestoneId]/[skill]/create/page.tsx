import { notFound } from "next/navigation";

import QuestionEditorView from "../../../../_components/editor/question-editor-view";
import { resolveSkillRoute } from "../../../../_utils/route-params.util";

interface CreateQuestionPageProps {
  params: Promise<{ milestoneId: string; skill: string }>;
  searchParams: Promise<{ type?: string; preview?: string }>;
}

const CreateQuestionPage = async ({ params, searchParams }: CreateQuestionPageProps) => {
  const [{ milestoneId, skill }, { type, preview }] = await Promise.all([params, searchParams]);
  const resolved = resolveSkillRoute(milestoneId, skill);

  if (!resolved) notFound();

  return (
    <QuestionEditorView
      key={`${resolved}-${preview ?? "new"}`}
      milestoneId={milestoneId}
      skill={resolved}
      typeId={type ?? null}
      previewRowId={preview ?? null}
    />
  );
};

export default CreateQuestionPage;
