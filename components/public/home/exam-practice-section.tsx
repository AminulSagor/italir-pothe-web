import { Gauge, GraduationCap, Route } from "lucide-react";

const practices = [
  {
    title: "CILS A2 Simulation",
    bangla: "আসল পরীক্ষার মতো অনুশীলন",
    description:
      "CILS A2 Integrazione পরীক্ষার পুরো অনুশীলন: শোনা, পড়া, লেখা ও কথা বলা। কথা বলার অংশে থাকছে AI।",
    label: "প্রো",
    icon: GraduationCap,
  },
  {
    title: "CEFR Level Test",
    bangla: "আপনার লেভেল জানুন",
    description:
      "নিজের ইতালিয়ান লেভেল জানুন। থাকছে স্পিকিং, গ্রামার ও শব্দের প্রশ্ন।",
    label: "প্রো",
    icon: Gauge,
  },
  {
    title: "Play & Learn",
    bangla: "খেলতে খেলতে শিখুন",
    description: "কুইজ আর ছোট ছোট গেমের মাধ্যমে ধাপে ধাপে ইতালিয়ান শিখুন।",
    label: "শীঘ্রই আসছে",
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
        <p className="mt-4 max-w-2xl text-lg leading-8 text-white/75" lang="bn">
          নিজের ইতালিয়ান লেভেল জানুন, আর আসল পরীক্ষার আগে পুরো পরীক্ষার অনুশীলন
          করুন।
        </p>

        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {practices.map(
            ({ title, bangla, description, label, icon: Icon }) => (
              <li className="rounded-2xl bg-white/[0.08] p-6" key={title}>
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-white text-[#276302]">
                    <Icon aria-hidden="true" size={23} />
                  </span>
                  <span
                    className={`rounded-full px-4 py-1.5 text-sm font-bold ${
                      label === "প্রো"
                        ? "bg-white text-[#1C4A04]"
                        : "border border-white/40 text-white"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-extrabold">{title}</h3>
                <p
                  className="mt-1 text-lg font-semibold text-white/85"
                  lang="bn"
                >
                  {bangla}
                </p>
                <p className="mt-3 leading-7 text-white/75" lang="bn">
                  {description}
                </p>
              </li>
            ),
          )}
        </ul>

        <p className="mt-6 text-sm text-white/70" lang="bn">
          এটি CILS-এর অফিসিয়াল পরীক্ষা নয়, শুধু অনুশীলন। Italir Pothe
          অফিসিয়াল CILS সার্টিফিকেট দেয় না।
        </p>
      </div>
    </section>
  );
}
