import { BookA, BriefcaseBusiness, LifeBuoy } from "lucide-react";

const freeTools = [
  {
    title: "Important Verbs",
    bangla: "সব ক্রিয়া ও তার রূপ",
    description: "Study Italian verbs with their full conjugations.",
    icon: BookA,
  },
  {
    title: "Job Sentences",
    bangla: "কাজের জায়গার বাক্য",
    description: "Learn what to say at work, sorted by profession.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Survival Italian",
    bangla: "জরুরি মুহূর্তের ইতালিয়ান",
    description: "Study with the PDF guide. Video lessons are coming soon.",
    icon: LifeBuoy,
  },
];

export function FreeSection() {
  return (
    <section className="bg-[#F3F5F1] py-14 text-[#12240A] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="text-3xl font-extrabold leading-[1.35] sm:text-[2.75rem] sm:leading-[1.3]"
          lang="bn"
        >
          ফ্রিতে শেখা শুরু করুন
        </h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {freeTools.map(({ title, bangla, description, icon: Icon }) => (
            <li className="flex gap-4" key={title}>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#276302] text-white">
                <Icon aria-hidden="true" size={22} />
              </span>
              <span>
                <span className="block text-xl font-extrabold">{title}</span>
                <span className="block font-semibold text-[#276302]" lang="bn">
                  {bangla}
                </span>
                <span className="mt-1 block leading-7 text-[#55634D]">{description}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-[#55634D]">
          Free in the Italir Pothe app. Short adverts may appear.
        </p>
      </div>
    </section>
  );
}
