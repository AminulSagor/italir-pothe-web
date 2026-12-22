import {
  Factory,
  SprayCan,
  Truck,
  Utensils,
  type LucideIcon,
} from "lucide-react";

import { PhoneFrame } from "@/components/public/home/phone-frame";

interface CareerTrack {
  italian: string;
  bangla: string;
  sentences?: string;
  icon: LucideIcon;
}

const tracks: CareerTrack[] = [
  {
    italian: "Ristorazione",
    bangla: "রেস্টুরেন্ট ও খাবারের কাজ",
    sentences: "১০০০ বাক্য",
    icon: Utensils,
  },
  {
    italian: "Magazzino e Logistica",
    bangla: "গুদাম ও লজিস্টিকসের কাজ",
    sentences: "৯০০ বাক্য",
    icon: Truck,
  },
  {
    italian: "Fabbrica e Produzione",
    bangla: "কারখানা ও উৎপাদনের কাজ",
    sentences: "৯০০ বাক্য",
    icon: Factory,
  },
  {
    italian: "Pulizie",
    bangla: "পরিষ্কার-পরিচ্ছন্নতার কাজ",
    icon: SprayCan,
  },
];

export function CareerTracksSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <h2
            className="max-w-2xl text-3xl font-extrabold leading-[1.35] text-[#12240A] sm:text-[2.75rem] sm:leading-[1.3]"
            lang="bn"
          >
            ইতালিতে কাজের জন্য, আপনার পেশার ভাষা
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-[#55634D]">
            Choose your job and learn the Italian sentences people really use
            there, each with its meaning in Bangla.
          </p>

          <ul className="mt-9 grid gap-3">
            {tracks.map(({ italian, bangla, sentences, icon: Icon }) => (
              <li
                className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl bg-[#F3F5F1] p-4 sm:p-5"
                key={italian}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#276302] text-white">
                  <Icon aria-hidden="true" size={22} />
                </span>
                <span className="min-w-0 flex-1 basis-40">
                  <span
                    className="block text-lg font-extrabold leading-snug text-[#12240A]"
                    lang="it"
                  >
                    {italian}
                  </span>
                  <span className="block text-[#55634D]" lang="bn">
                    {bangla}
                  </span>
                </span>
                {sentences && (
                  <span
                    className="rounded-full bg-[#84FA42] px-4 py-1.5 text-sm font-bold text-[#12300A]"
                    lang="bn"
                  >
                    {sentences}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        <PhoneFrame
          alt="Career Tracks screen in the app, with job sentences for restaurants, warehouses and factories"
          className="mx-auto w-[280px] shadow-[0_30px_60px_rgba(18,48,10,0.22)] sm:w-[320px]"
          height={1250}
          src="/images/app/career-tracks.webp"
        />
      </div>
    </section>
  );
}
