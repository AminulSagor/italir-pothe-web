import { Gauge, GraduationCap, Route } from "lucide-react";

const practices = [
  {
    title: "CEFR Level Test",
    bangla: "নিজের লেভেল জানুন",
    description:
      "Find your Italian level in 8–10 minutes with an AI speaking test and questions on grammar and vocabulary.",
    icon: Gauge,
  },
  {
    title: "CILS A2 Preparation",
    bangla: "CILS A2 পরীক্ষার প্রস্তুতি",
    description:
      "Practise listening, reading, writing and speaking, then take a full mock exam.",
    icon: GraduationCap,
  },
  {
    title: "Play & Learn",
    bangla: "খেলতে খেলতে শিখুন",
    description:
      "Follow a learning path of short listening and word games, one step at a time.",
    icon: Route,
  },
];

export function ExamPracticeSection() {
  return (
    <section className="bg-[#12240A] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="max-w-3xl text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]"
          lang="bn"
        >
          লেভেল জানুন, পরীক্ষার জন্য প্রস্তুত হন
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/75">
          Check where you are, practise every part of the exam and see your
          progress. You can try the level test and CILS practice for free.
        </p>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {practices.map(({ title, bangla, description, icon: Icon }) => (
            <li className="rounded-2xl bg-white/[0.08] p-6" key={title}>
              <span className="grid size-12 place-items-center rounded-full bg-white text-[#276302]">
                <Icon aria-hidden="true" size={23} />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold">{title}</h3>
              <p className="mt-1 text-lg font-semibold text-white/85" lang="bn">
                {bangla}
              </p>
              <p className="mt-3 leading-7 text-white/75">{description}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-white/70">
          Unofficial CILS practice. Italir Pothe does not issue the official
          CILS certificate.
        </p>
      </div>
    </section>
  );
}
