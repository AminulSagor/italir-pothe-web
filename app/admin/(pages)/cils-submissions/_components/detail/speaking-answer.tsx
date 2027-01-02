import AudioPlayer from "@/app/admin/(pages)/cils-question-bank/_components/editor/shared/audio-player";
import type { MonologueContent, RoleplayContent } from "@/types/cils-exam/question-set.type";
import type { SpeakingResponse, SubmissionPart } from "@/types/cils-exam/submission.type";

const readOptions = ({ part, content }: SubmissionPart) =>
  part === 1
    ? (content as RoleplayContent).roles.map(({ scenarioTitle, prompt }) => ({ title: scenarioTitle, prompt }))
    : (content as MonologueContent).topics;

const SpeakingAnswer = ({ part }: { part: SubmissionPart }) => {
  const { roleIndex, topicIndex, turns = [] } = (part.response ?? {}) as SpeakingResponse;
  const chosen = part.part === 1 ? roleIndex : topicIndex;

  return (
    <>
      {readOptions(part).map(({ title, prompt }, position) => (
        <div
          key={`${position}-${title}`}
          className={`rounded-xl border p-3 text-xs ${
            position === chosen ? "border-[#2E5A12] bg-[#E3F6D5]" : "border-[#E4E9E4] bg-white"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="font-bold text-[#202420]">
              {String.fromCharCode(65 + position)} · {title}
            </p>
            {position === chosen && (
              <span className="rounded-full bg-[#2E5A12] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                Scelta
              </span>
            )}
          </div>
          <p className="mt-1 text-[#657069]">{prompt}</p>
        </div>
      ))}
      <div className="flex items-center gap-3 rounded-xl border border-[#E4E9E4] bg-white p-3 text-xs">
        {part.recording ? <AudioPlayer file={part.recording} /> : <p className="text-[#657069]">No recording.</p>}
      </div>
      <div className="space-y-2 rounded-xl border border-[#E4E9E4] bg-white p-3 text-xs">
        <p className="text-[10px] font-bold uppercase text-[#2E5A12]">Trascrizione</p>
        {turns.map(({ speaker, text }, position) => (
          <p key={`${position}-${speaker}`} className="break-words text-[#202420]">
            <span className={`font-bold ${speaker === "student" ? "text-[#2E5A12]" : ""}`}>
              {speaker === "student" ? "Studente" : "Esaminatore AI"}:
            </span>{" "}
            {text}
          </p>
        ))}
        {!turns.length && <p className="text-[#657069]">Nothing was said.</p>}
      </div>
    </>
  );
};

export default SpeakingAnswer;
