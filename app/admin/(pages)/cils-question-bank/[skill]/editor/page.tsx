import { notFound } from "next/navigation";

import SavedSetEditor from "../../_components/editor/saved-set-editor";
import SetEditor from "../../_components/editor/set-editor";
import { isCilsSkill } from "../../_utils/skill-param.util";

interface SkillEditorPageProps {
  params: Promise<{
    skill: string;
  }>;
  searchParams: Promise<{
    id?: string | string[];
    part?: string | string[];
  }>;
}

export default async function SkillEditorPage({ params, searchParams }: SkillEditorPageProps) {
  const [{ skill }, { id, part }] = await Promise.all([params, searchParams]);

  if (!isCilsSkill(skill)) notFound();
  if (typeof id === "string") return <SavedSetEditor key={id} skill={skill} id={id} />;

  const newPart = part === "2" ? 2 : 1;

  return <SetEditor key={`${skill}-${newPart}`} skill={skill} part={newPart} />;
}
