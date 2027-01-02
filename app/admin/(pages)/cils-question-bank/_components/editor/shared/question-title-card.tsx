import LabeledField from "@/components/UI/inputs/labeled-field";

interface QuestionTitleCardProps {
  value: string;
  onChange: (value: string) => void;
}

/** Only the admin sees this title. */
const QuestionTitleCard = ({ value, onChange }: QuestionTitleCardProps) => (
  <section className="rounded-3xl border border-[#EEF1EE] bg-white p-5 shadow-sm md:p-6">
    <LabeledField
      label="Question Title"
      value={value}
      placeholder="Write your question title (this is just for you to organize)"
      onChange={(event) => onChange(event.target.value)}
    />
  </section>
);

export default QuestionTitleCard;
