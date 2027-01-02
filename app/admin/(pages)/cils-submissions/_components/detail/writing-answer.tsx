import { countWords } from "@/app/admin/(pages)/cils-question-bank/_utils/word-count.util";
import type { ImageWritingContent, MessagesContent } from "@/types/cils-exam/question-set.type";
import type { SubmissionPart, WritingResponse } from "@/types/cils-exam/submission.type";

const AnswerText = ({ title, text }: { title: string; text: string }) => (
  <div>
    <p className="text-[10px] font-bold uppercase text-[#2E5A12]">{title}</p>
    <p className="mt-1 whitespace-pre-wrap break-words text-xs text-[#202420]">{text || "— (No answer)"}</p>
  </div>
);

const PictureAnswer = ({ part }: { part: SubmissionPart }) => {
  const content = part.content as ImageWritingContent;
  const { imageIndex, text = "" } = (part.response ?? {}) as WritingResponse;
  const fileId = typeof imageIndex === "number" ? content.images[imageIndex]?.imageFileId : null;
  const image = part.files.find((file) => file.fileId === fileId);

  return (
    <>
      <div className="rounded-xl bg-[#2E5A12] p-3 text-white">
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image.url} alt="Picture chosen by the student" className="mb-2 w-full rounded-lg object-cover" />
        )}
        <p className="text-sm font-bold">{content.taskTitle}</p>
        <p className="mt-1 text-[11px]">{content.instructions}</p>
      </div>
      <div className="rounded-xl border border-[#E4E9E4] bg-white p-3">
        <AnswerText title="La tua descrizione" text={text} />
      </div>
    </>
  );
};

const MessageAnswers = ({ part }: { part: SubmissionPart }) => {
  const { messages, minWords, maxWords } = part.content as MessagesContent;
  const { replies = [] } = (part.response ?? {}) as WritingResponse;

  return messages.map(({ title, prompt }, position) => (
    <div key={`${position}-${prompt}`} className="space-y-2 rounded-xl border border-[#E4E9E4] bg-white p-3">
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#202420]">
        <p>
          Messaggio {position + 1} di {messages.length}
          {title && ` · ${title}`}
        </p>
        <span className="shrink-0 rounded-full bg-[#EEF0EE] px-2 py-0.5 text-[10px]">
          {countWords(replies[position] ?? "")} / {minWords}–{maxWords} parole
        </span>
      </div>
      <p className="rounded-lg bg-[#F7F9F6] px-3 py-2 text-xs text-[#657069]">{prompt}</p>
      <AnswerText title="La tua risposta" text={replies[position] ?? ""} />
    </div>
  ));
};

const WritingAnswer = ({ part }: { part: SubmissionPart }) =>
  part.part === 1 ? <PictureAnswer part={part} /> : <MessageAnswers part={part} />;

export default WritingAnswer;
