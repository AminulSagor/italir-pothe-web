import AudioPlayer from "@/app/admin/(pages)/cils-question-bank/_components/editor/shared/audio-player";
import { countWords } from "@/app/admin/(pages)/cils-question-bank/_utils/word-count.util";
import type { SubmissionModule, SubmissionPart, WritingResponse } from "@/types/cils-exam/submission.type";

import { PROVA_TITLES } from "../../_utils/section-labels.util";
import AnswerList from "./answer-list";
import PreviewBox from "./preview-box";
import SpeakingAnswer from "./speaking-answer";
import WritingAnswer from "./writing-answer";

const countCorrect = (part: SubmissionPart): number => part.answers?.filter(({ isCorrect }) => isCorrect).length ?? 0;

const countWritten = ({ response }: SubmissionPart): number => {
  const { text = "", replies = [] } = (response ?? {}) as WritingResponse;

  return countWords([text, ...replies].join(" "));
};

const sum = (parts: SubmissionPart[], count: (part: SubmissionPart) => number): number =>
  parts.reduce((total, part) => total + count(part), 0);

/** The short text next to the answers of one part, or of both together. */
export const getPreviewBadge = (skill: SubmissionModule["skill"], parts: SubmissionPart[]): string => {
  if (skill === "writing") return `${sum(parts, countWritten)} words`;
  if (skill === "speaking") {
    return `${sum(parts, ({ recording }) => (recording ? 1 : 0))} recorded`;
  }
  return `${sum(parts, countCorrect)} / ${sum(parts, ({ answers }) => answers?.length ?? 0)} matched`;
};

const PartAnswer = ({ skill, part }: { skill: SubmissionModule["skill"]; part: SubmissionPart }) => {
  if (skill === "writing") return <WritingAnswer part={part} />;
  if (skill === "speaking") return <SpeakingAnswer part={part} />;
  return (
    <>
      {part.files.map((file) => (
        <div key={file.fileId} className="flex items-center gap-3 rounded-xl border border-[#E4E9E4] bg-white p-3">
          <AudioPlayer file={file} />
        </div>
      ))}
      <AnswerList content={part.content} answers={part.answers ?? []} />
    </>
  );
};

const SectionPreview = ({ skill, parts }: SubmissionModule) => (
  <div className="grid items-start gap-3 border-t border-[#EEF1EE] bg-white p-4 md:grid-cols-2">
    {parts.map((part) => (
      <PreviewBox
        key={part.part}
        title={`Prova ${part.part} · ${PROVA_TITLES[skill][part.part]}`}
        badge={getPreviewBadge(skill, [part])}
        isBad={part.answers !== null && countCorrect(part) * 2 < part.answers.length}
      >
        <PartAnswer skill={skill} part={part} />
        {part.feedback && (
          <div className="rounded-xl border border-[#E4E9E4] bg-white p-3 text-xs">
            <p className="text-[10px] font-bold uppercase text-[#2E5A12]">AI Feedback</p>
            <p className="mt-1 text-[#202420]">{part.feedback}</p>
          </div>
        )}
      </PreviewBox>
    ))}
  </div>
);

export default SectionPreview;
