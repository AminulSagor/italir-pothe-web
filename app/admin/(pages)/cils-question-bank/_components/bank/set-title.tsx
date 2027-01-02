import ToneBadge from "@/components/UI/badges/tone-badge";
import type { QuestionSetRow } from "@/types/cils-exam/question-set.type";

const SetTitle = ({ set }: { set: QuestionSetRow }) => (
  <span className="flex flex-wrap items-center gap-2">
    {set.title || <span className="italic text-[#657069]">No title yet</span>}
    {set.status === "draft" && <ToneBadge tone="gray">Draft</ToneBadge>}
  </span>
);

export default SetTitle;
