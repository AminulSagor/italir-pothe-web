import {
  Factory,
  HardHat,
  Hotel,
  Package,
  SprayCan,
  Store,
  Tractor,
  Truck,
  Utensils,
  Wrench,
  type LucideIcon,
} from "lucide-react";

interface CareerTrack {
  italian: string;
  bangla: string;
  sentences: string;
  icon: LucideIcon;
}

const tracks: CareerTrack[] = [
  {
    italian: "Ristorazione",
    bangla: "রেস্টুরেন্ট ও খাবারের কাজ",
    sentences: "১০০০",
    icon: Utensils,
  },
  {
    italian: "Magazzino e Logistica",
    bangla: "গুদাম ও লজিস্টিকসের কাজ",
    sentences: "৯০০",
    icon: Package,
  },
  {
    italian: "Fabbrica e Produzione",
    bangla: "কারখানা ও উৎপাদনের কাজ",
    sentences: "৯০০",
    icon: Factory,
  },
  {
    italian: "Pulizie",
    bangla: "পরিষ্কার-পরিচ্ছন্নতার কাজ",
    sentences: "৯০০",
    icon: SprayCan,
  },
  {
    italian: "Edilizia",
    bangla: "নির্মাণকাজ",
    sentences: "১০০০",
    icon: HardHat,
  },
  {
    italian: "Negozi e Supermercati",
    bangla: "দোকান ও সুপারমার্কেটের কাজ",
    sentences: "৯০০",
    icon: Store,
  },
  {
    italian: "Hotel e Servizi Alberghieri",
    bangla: "হোটেল ও অতিথিসেবার কাজ",
    sentences: "৮৯৯",
    icon: Hotel,
  },
  {
    italian: "Agricoltura",
    bangla: "কৃষি ও খামারের কাজ",
    sentences: "৯০০",
    icon: Tractor,
  },
  {
    italian: "Consegne e Trasporti",
    bangla: "ডেলিভারি ও পরিবহনের কাজ",
    sentences: "৬৬০",
    icon: Truck,
  },
  {
    italian: "Meccanica e Lavori Tecnici",
    bangla: "মেকানিক ও কারিগরি কাজ",
    sentences: "১০০০",
    icon: Wrench,
  },
];

export function CareerTracksSection() {
  return (
    <section className="bg-[#F3F5F1] py-16 text-[#12240A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3" lang="bn">
          <h2 className="text-4xl font-bold leading-[1.3] sm:text-6xl sm:leading-[1.2]">
            ১০টি পেশা, ৯০০০+ কাজের বাক্য
          </h2>
          <span className="rounded-full bg-[#276302] px-6 py-2 text-xl font-bold text-white sm:text-2xl">
            সবগুলো ফ্রি
          </span>
        </div>
        <p
          className="mt-3 max-w-2xl text-lg leading-8 text-[#55634D] sm:text-xl"
          lang="bn"
        >
          নিজের পেশার দরকারি ইতালিয়ান বাক্য শিখুন, বাংলা অর্থসহ, Italir Pothe
          অ্যাপে।
        </p>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
          {tracks.map(({ italian, bangla, sentences, icon: Icon }) => (
            <li
              className="flex flex-col rounded-[1.5rem] bg-white p-2"
              key={italian}
            >
              <span
                aria-hidden="true"
                className="grid h-28 place-items-center rounded-[1.1rem] bg-[#EAF0E7]"
              >
                <span className="grid size-16 place-items-center rounded-full bg-[#276302] text-white">
                  <Icon size={30} strokeWidth={1.7} />
                </span>
              </span>
              <span className="flex flex-1 flex-col p-2.5 pt-4 sm:p-3 sm:pt-4">
                <span className="text-lg font-bold leading-snug" lang="it">
                  {italian}
                </span>
                <span className="mb-4 mt-1 leading-6 text-[#55634D]" lang="bn">
                  {bangla}
                </span>
                <span
                  className="mt-auto border-t border-[#E4E8E1] pt-3 text-lg font-bold text-[#276302]"
                  lang="bn"
                >
                  {sentences} বাক্য
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
