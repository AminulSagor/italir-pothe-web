import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MessageSquareText,
  Video,
} from "lucide-react";

export function WebinarSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl bg-[#1C4A04] px-6 py-10 text-white sm:px-10 sm:py-12 lg:grid-cols-[1fr_0.8fr] lg:px-14">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-white/70">
              Live learning
            </p>

            <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-[-0.045em] text-white sm:text-4xl lg:text-5xl">
              Webinars that make learning more interactive
            </h2>

            <p
              className="mt-5 max-w-2xl text-base leading-8 text-[#E9ECE6] sm:text-lg"
              lang="bn"
            >
              ভাষার অনুশীলন, কাজের প্রস্তুতি আর সরাসরি প্রশ্নোত্তরের জন্য লাইভ
              সেশনে যোগ দিন।
            </p>

            <Link
              href="/webinars"
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white bg-white px-6 font-black !text-[#1C4A04] shadow-sm transition hover:bg-[#F3F5F1] hover:!text-[#1C4A04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C4A04]"
            >
              Explore Webinars
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { icon: Video, label: "লাইভ সেশন" },
              { icon: MessageSquareText, label: "সরাসরি প্রশ্নোত্তর" },
              { icon: CalendarDays, label: "আগামী সেশনের সময়সূচি" },
            ].map(({ icon: Icon, label }) => (
              <div
                className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"
                key={label}
              >
                <span className="grid size-11 place-items-center rounded-2xl bg-white text-[#276302]">
                  <Icon aria-hidden="true" size={21} />
                </span>
                <span className="font-bold" lang="bn">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
