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
    <section className="bg-[#F3F5F1] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span
          className="mb-4 inline-block rounded-full bg-[#276302] px-5 py-1.5 text-lg font-extrabold text-white"
          lang="bn"
        >
          সবগুলো ফ্রি
        </span>
        <h2
          className="max-w-3xl text-3xl font-extrabold leading-[1.35] text-[#12240A] sm:text-[2.75rem] sm:leading-[1.3]"
          lang="bn"
        >
          ১০টি পেশা, ৯০০০+ কাজের বাক্য
        </h2>
        <p
          className="mt-4 max-w-2xl text-lg leading-8 text-[#55634D]"
          lang="bn"
        >
          আপনার পেশা বেছে নিন এবং কাজের জায়গায় দরকারি ইতালিয়ান বাক্য শিখুন,
          বাংলা অর্থসহ। সব বাক্য Italir Pothe অ্যাপের ভেতরেই আছে।
        </p>

        <ul className="mt-10 grid gap-3 lg:grid-cols-2">
          {tracks.map(({ italian, bangla, sentences, icon: Icon }) => (
            <li
              className="flex items-center gap-4 rounded-2xl bg-white p-4 sm:p-5"
              key={italian}
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#276302] text-white">
                <Icon aria-hidden="true" size={22} />
              </span>
              <span className="min-w-0 flex-1">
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
              <span
                className="shrink-0 text-right font-bold text-[#276302]"
                lang="bn"
              >
                {sentences} বাক্য
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
