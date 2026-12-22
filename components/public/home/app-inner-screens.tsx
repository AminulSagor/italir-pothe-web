import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  BookOpen,
  ChevronRight,
  Factory,
  FileQuestion,
  Languages,
  ListChecks,
  Package,
  Search,
  SprayCan,
  Store,
  Target,
  Utensils,
  Volume2,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

/** Order in which the phone opens its screens. Each one takes 5 seconds. */
export const APP_SCENES = {
  verbs: 0,
  survival: 1,
  career: 2,
  course: 3,
} as const;

export type AppScene = keyof typeof APP_SCENES;

export function sceneDelay(scene: AppScene) {
  return { animationDelay: `${APP_SCENES[scene] * 5}s` };
}

interface InnerScreenProps {
  scene: AppScene;
  title: string;
  subtitle: string;
  children: ReactNode;
}

function InnerScreen({ scene, title, subtitle, children }: InnerScreenProps) {
  return (
    <div
      className="app-scene-screen absolute inset-0 bg-[#FAFAFA] px-4 pt-6"
      style={sceneDelay(scene)}
    >
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#276302] shadow-sm">
          <ArrowLeft size={18} />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block text-[17px] font-extrabold">{title}</span>
          <span className="mt-0.5 block text-[12px] text-[#6B7566]" lang="bn">
            {subtitle}
          </span>
        </span>
      </div>
      <div className="mt-4 space-y-2.5">{children}</div>
    </div>
  );
}

const verbs = [
  { verb: "abitare", bangla: "বাস করা", type: "Regular", group: "-ARE" },
  { verb: "andare", bangla: "যাওয়া", type: "Irregular", group: "-ARE" },
  { verb: "avere", bangla: "থাকা (মালিকানা)", type: "Irregular", group: "-ERE" },
  { verb: "dormire", bangla: "ঘুমানো", type: "Regular", group: "-IRE" },
  { verb: "essere", bangla: "হওয়া", type: "Irregular", group: "-ERE" },
];

const phrases = [
  { italian: "Quanto costa?", bangla: "এটার দাম কত?" },
  { italian: "Dov’è la stazione?", bangla: "স্টেশন কোথায়?" },
  { italian: "Può ripetere, per favore?", bangla: "আবার বলবেন, প্লিজ?" },
  { italian: "Ho bisogno di aiuto.", bangla: "আমার সাহায্য দরকার।" },
  { italian: "Vorrei un caffè.", bangla: "আমি একটা কফি চাই।" },
  { italian: "Ho un appuntamento.", bangla: "আমার অ্যাপয়েন্টমেন্ট আছে।" },
];

const jobs: {
  italian: string;
  bangla: string;
  sentences: number;
  icon: LucideIcon;
  color: string;
}[] = [
  {
    italian: "Ristorazione",
    bangla: "রেস্টুরেন্ট ও খাবারের কাজ",
    sentences: 1000,
    icon: Utensils,
    color: "bg-[#DDEFDD] text-[#2E8B34]",
  },
  {
    italian: "Magazzino e Logistica",
    bangla: "গুদাম ও লজিস্টিকসের কাজ",
    sentences: 900,
    icon: Package,
    color: "bg-[#FFE8DC] text-[#C2500F]",
  },
  {
    italian: "Fabbrica e Produzione",
    bangla: "কারখানা ও উৎপাদনের কাজ",
    sentences: 900,
    icon: Factory,
    color: "bg-[#D9EBFD] text-[#1766BE]",
  },
  {
    italian: "Pulizie",
    bangla: "পরিষ্কার-পরিচ্ছন্নতার কাজ",
    sentences: 900,
    icon: SprayCan,
    color: "bg-[#EADDF3] text-[#8A35B5]",
  },
  {
    italian: "Negozi e Supermercati",
    bangla: "দোকান ও সুপারমার্কেটের কাজ",
    sentences: 900,
    icon: Store,
    color: "bg-[#F6DADD] text-[#B52B40]",
  },
];

const courseParts: { label: string; icon: LucideIcon }[] = [
  { label: "থিওরি", icon: BookOpen },
  { label: "ভোকাবুলারি", icon: Languages },
  { label: "প্র্যাকটিস হাব", icon: Target },
  { label: "কুইজ", icon: ListChecks },
  { label: "CILS A2 সিমুলেশন", icon: BadgeCheck },
  { label: "CEFR লেভেল টেস্ট", icon: FileQuestion },
];

/** The screens that slide in over the app home screen, one after another. */
export function AppInnerScreens() {
  return (
    <>
      <InnerScreen
        scene="verbs"
        subtitle="দরকারি ভার্ব, বাংলা অর্থসহ"
        title="Important Verbs"
      >
        <span className="flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 text-[12px] text-[#6B7566] shadow-sm">
          <Search className="text-[#276302]" size={15} />
          Search for a verb
        </span>
        {verbs.map(({ verb, bangla, type, group }) => (
          <div
            className="flex items-center gap-3 rounded-[1.3rem] bg-white px-4 py-3 shadow-sm"
            key={verb}
          >
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block text-[17px] font-extrabold" lang="it">
                {verb}
              </span>
              <span className="mt-1 block text-[12px] text-[#55634D]" lang="bn">
                {bangla}
              </span>
              <span className="mt-1.5 block text-[10px] font-bold text-[#276302]">
                {type} · {group}
              </span>
            </span>
            <span className="grid size-8 place-items-center rounded-full bg-[#F3F5F1] text-[#276302]">
              <ArrowRight size={15} />
            </span>
          </div>
        ))}
      </InnerScreen>

      <InnerScreen
        scene="survival"
        subtitle="প্রতিদিনের দরকারি কথা"
        title="Survival Italian"
      >
        {phrases.map(({ italian, bangla }) => (
          <div
            className="flex items-center gap-3 rounded-[1.3rem] border-b-[3px] border-[#F5D85A] bg-[#FFF4CC] px-4 py-3 text-[#5B3A06]"
            key={italian}
          >
            <span className="min-w-0 flex-1 leading-snug">
              <span className="block text-[14px] font-extrabold" lang="it">
                {italian}
              </span>
              <span className="mt-0.5 block text-[12px]" lang="bn">
                {bangla}
              </span>
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white">
              <Volume2 size={15} />
            </span>
          </div>
        ))}
      </InnerScreen>

      <InnerScreen
        scene="career"
        subtitle="আপনার কাজের দরকারি বাক্য"
        title="Career Tracks"
      >
        {jobs.map(({ italian, bangla, sentences, icon: Icon, color }) => (
          <div
            className={`flex items-center gap-3 rounded-[1.5rem] p-3.5 ${color}`}
            key={italian}
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/60">
              <Icon size={19} />
            </span>
            <span className="min-w-0 flex-1 leading-snug">
              <span
                className="block text-[14px] font-extrabold text-[#1B1F19]"
                lang="it"
              >
                {italian}
              </span>
              <span className="block text-[11.5px] text-[#4A5245]" lang="bn">
                {bangla}
              </span>
              <span className="mt-0.5 block text-[11px] font-bold">
                {sentences} sentences
              </span>
            </span>
            <ChevronRight className="shrink-0" size={16} />
          </div>
        ))}
      </InnerScreen>

      <InnerScreen
        scene="course"
        subtitle="A0 থেকে A2, CILS প্রস্তুতিসহ"
        title="Pro Course"
      >
        <div className="rounded-[1.4rem] bg-[linear-gradient(120deg,#12240A,#2C5E12)] p-4 text-white">
          <span className="block text-[17px] font-bold leading-snug" lang="bn">
            ইতালিয়ান ভাষা সহজ পাঠ
          </span>
          <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-white/25">
            <span className="block h-full w-3/5 rounded-full bg-white" />
          </span>
          <span
            className="mt-4 block rounded-full bg-white py-2 text-center text-[12px] font-bold text-[#1C4A04]"
            lang="bn"
          >
            শেখা চালিয়ে যান
          </span>
        </div>
        {courseParts.map(({ label, icon: Icon }) => (
          <div
            className="flex items-center gap-3 rounded-[1.2rem] bg-white px-3.5 py-2.5 shadow-sm"
            key={label}
          >
            <span className="grid size-8 place-items-center rounded-xl bg-[#276302] text-white">
              <Icon size={16} />
            </span>
            <span className="flex-1 text-[13px] font-bold" lang="bn">
              {label}
            </span>
            <ChevronRight className="text-[#276302]" size={15} />
          </div>
        ))}
      </InnerScreen>
    </>
  );
}
