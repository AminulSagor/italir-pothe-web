import { PhoneFrame } from "@/components/public/home/phone-frame";

const practices = [
  {
    title: "প্রতিটি ক্রিয়া, বাংলা অর্থসহ",
    description:
      "Search Italian verbs, see every form with its Bangla meaning, listen to the pronunciation and save the ones you need.",
    src: "/images/app/important-verbs.webp",
    alt: "Important Verbs screen in the app, with Italian verbs and Bangla meanings",
  },
  {
    title: "প্রতিদিন ছোট ছোট চ্যালেঞ্জ",
    description:
      "Finish short daily tasks, earn XP and keep your streak alive, so learning becomes a habit.",
    src: "/images/app/daily-challenges.webp",
    alt: "Daily Challenges screen in the app, with tasks and XP rewards",
  },
];

export function DailyPracticeSection() {
  return (
    <section className="bg-[#F3F5F1] py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {practices.map((practice) => (
          <article
            className="overflow-hidden rounded-[2.25rem] bg-[#276302] px-6 pt-10 text-white sm:px-10 sm:pt-12"
            key={practice.src}
          >
            <h2
              className="text-2xl font-extrabold leading-[1.4] sm:text-[2rem] sm:leading-[1.35]"
              lang="bn"
            >
              {practice.title}
            </h2>
            <p className="mt-3 max-w-md leading-7 text-[#DCEBD2] lg:min-h-[5.25rem]">
              {practice.description}
            </p>
            <div className="mt-9 h-[380px] overflow-hidden">
              <PhoneFrame
                alt={practice.alt}
                className="mx-auto w-[270px] sm:w-[310px]"
                height={1214}
                src={practice.src}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
