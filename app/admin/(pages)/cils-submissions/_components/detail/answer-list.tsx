import type { ListeningContent, MatchingContent } from "@/types/cils-exam/question-set.type";
import type { ReviewedAnswer, SubmissionPart } from "@/types/cils-exam/submission.type";

const withLetter = (text: string, options: string[]): string => {
  const index = options.indexOf(text);

  return index < 0 ? text : `${String.fromCharCode(65 + index)} · ${text}`;
};

/** The choices of one question. A cloze has none. */
const getOptions = (content: SubmissionPart["content"], position: number): string[] => {
  if ("questions" in content) return (content as ListeningContent).questions[position]?.options ?? [];
  if ("continuations" in content) return (content as MatchingContent).continuations;
  return [];
};

interface AnswerListProps {
  content: SubmissionPart["content"];
  answers: ReviewedAnswer[];
}

/** Every question of a listening or reading part, right or wrong. */
const AnswerList = ({ content, answers }: AnswerListProps) => (
  <ol className="space-y-2">
    {answers.map(({ question, given, correct, isCorrect }, position) => {
      const options = getOptions(content, position);

      return (
        <li
          key={`${position}-${question}`}
          className={`rounded-xl border bg-white p-3 text-xs ${isCorrect ? "border-[#E4E9E4]" : "border-[#F5C2BD]"}`}
        >
          <p className="font-bold text-[#202420]">
            {position + 1}. {question}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[#657069]">
              Student answer:{" "}
              <span className={`font-bold ${isCorrect ? "text-[#202420]" : "text-[#B42318]"}`}>
                {given ? withLetter(given, options) : "— (No answer)"}
              </span>
            </p>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                isCorrect ? "bg-[#C8F5A0] text-[#2E5A12]" : "bg-[#FDE2E0] text-[#B42318]"
              }`}
            >
              {isCorrect ? "✓ Correct" : `✗ Key: ${withLetter(correct, options)}`}
            </span>
          </div>
        </li>
      );
    })}
  </ol>
);

export default AnswerList;
