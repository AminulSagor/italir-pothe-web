import { PhoneFrame } from "@/components/public/home/phone-frame";

const practices = [
  {
    title: "প্রতিটি ক্রিয়া, বাংলা অর্থসহ",
    description:
      "ক্রিয়া খুঁজুন, বাংলা অর্থসহ সব রূপ দেখুন, উচ্চারণ শুনুন এবং দরকারিগুলো সেভ করুন।",
    src: "/images/app/important-verbs.webp",
    alt: "Important Verbs screen in the app, with Italian verbs and Bangla meanings",
  },
  {
    title: "প্রতিদিন ছোট ছোট চ্যালেঞ্জ",
    description:
      "প্রতিদিনের ছোট কাজ শেষ করুন, XP পান, আর শেখাকে অভ্যাসে পরিণত করুন।",
    src: "/images/app/daily-challenges.webp",
    alt: "Daily Challenges screen in the app, with tasks and XP rewards",
  },
];

export function DailyPracticeSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {practices.map((practice) => (
          <article
            className="overflow-hidden rounded-3xl bg-[#F3F5F1] px-6 pt-10 text-[#12240A] sm:px-10 sm:pt-12"
            key={practice.src}
          >
            <h2
              className="text-2xl font-extrabold leading-[1.4] sm:text-[2rem] sm:leading-[1.35]"
              lang="bn"
            >
              {practice.title}
            </h2>
            <p
              className="mt-3 max-w-md leading-7 text-[#55634D] lg:min-h-[5.25rem]"
              lang="bn"
            >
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
