import {
  BadgeCheck,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Compass,
  FileQuestion,
  Flame,
  LifeBuoy,
  MessageSquare,
  Play,
  Target,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";

import {
  AppInnerScreens,
  sceneDelay,
  type AppScene,
} from "@/components/public/home/app-inner-screens";

interface TileProps {
  label: string;
  icon: LucideIcon;
  /** Gradient of the small icon square. */
  iconColor: string;
  /** Background, border and text colours of the tile. */
  tileColor: string;
  /** Screen that opens when this tile is tapped in the animation. */
  scene?: AppScene;
}

/** The finger tap shown on a tile just before its screen opens. */
function Tap({ scene }: { scene?: AppScene }) {
  if (!scene) return null;

  return (
    <span className="absolute inset-0 grid place-items-center">
      <span
        className="app-scene-finger size-11 rounded-full border-2 border-white bg-[#12240A]/45 shadow-lg"
        style={sceneDelay(scene)}
      />
    </span>
  );
}

function SmallTile({
  label,
  icon: Icon,
  iconColor,
  tileColor,
  scene,
}: TileProps) {
  return (
    <div
      className={`relative rounded-[1.4rem] border-b-[3px] p-3 ${tileColor} ${scene ? "app-scene-press" : ""}`}
      style={scene && sceneDelay(scene)}
    >
      <span
        className={`grid size-9 place-items-center rounded-xl text-white ${iconColor}`}
      >
        <Icon size={18} />
      </span>
      <span className="mt-2.5 block text-[13px] font-bold">{label}</span>
      <Tap scene={scene} />
    </div>
  );
}

function WideTile({
  label,
  icon: Icon,
  iconColor,
  tileColor,
  scene,
}: TileProps) {
  return (
    <div
      className={`relative flex items-center gap-3 rounded-[1.6rem] border-b-[3px] p-3 ${tileColor} ${scene ? "app-scene-press" : ""}`}
      style={scene && sceneDelay(scene)}
    >
      <span
        className={`grid size-9 place-items-center rounded-xl text-white ${iconColor}`}
      >
        <Icon size={18} />
      </span>
      <span className="flex-1 text-[13px] font-bold">{label}</span>
      <span className="grid size-7 place-items-center rounded-full bg-white">
        <ChevronRight size={15} />
      </span>
      <Tap scene={scene} />
    </div>
  );
}

const weekDays = ["M", "T", "W", "T", "F", "S", "S"];

/**
 * The app's new home screen, drawn in code from the app design so that it
 * stays sharp at every size. It plays a short loop that taps a tile and opens
 * its screen. It is a picture, so nothing in it is clickable.
 */
export function AppHomeScreen({ className = "" }: { className?: string }) {
  return (
    <div
      aria-label="Home screen of the Italir Pothe app, with courses, skill builders, CEFR level test, CILS practice and a daily streak"
      className={`app-scene relative overflow-hidden rounded-[2.5rem] border-[9px] border-[#0E1C07] bg-[#FAFAFA] text-left text-[#1B1F19] ${className}`}
      role="img"
    >
      <div aria-hidden="true" className="space-y-3 px-4 pb-5 pt-6">
        <div className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-full bg-[#276302] text-white ring-2 ring-[#5FB02B] ring-offset-2">
            <UserRound size={20} />
          </span>
          <span className="flex-1 leading-tight">
            <span className="block text-[11px] text-[#6B7566]">Benvenuto,</span>
            <span className="block text-[15px] font-extrabold text-[#3A7F0D]">
              Ciao!
            </span>
          </span>
          <Bell className="text-[#3A7F0D]" size={19} />
          <MessageSquare className="text-[#3A7F0D]" size={19} />
        </div>

        <div
          className="app-scene-press relative rounded-[1.4rem] bg-[linear-gradient(120deg,#12240A,#2C5E12)] p-4 text-white"
          style={sceneDelay("course")}
        >
          <span className="block max-w-[11rem] text-[15px] font-semibold leading-snug">
            <span lang="bn">ইতালিয়ান ভাষা সহজ পাঠ</span>
          </span>
          <span className="mt-6 flex items-center gap-3">
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
              <span className="block h-full w-3/5 rounded-full bg-white" />
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[11px] font-bold">
              <Play fill="currentColor" size={10} />
              Resume
            </span>
          </span>
          <Tap scene="course" />
        </div>

        <div className="flex items-center gap-3 rounded-[1.6rem] border-b-[3px] border-[#A5DC86] bg-[#C6F3AC] p-3">
          <span className="grid size-9 place-items-center rounded-xl bg-[#276302] text-white">
            <Compass size={18} />
          </span>
          <span className="flex-1 text-[13px] font-bold">Play &amp; Learn</span>
          <span className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold">
            Coming soon
          </span>
        </div>

        <span className="block pt-1 text-base font-extrabold">
          Skill Builders
        </span>
        <div className="grid grid-cols-2 gap-3">
          <SmallTile
            icon={Zap}
            iconColor="bg-[#12A37B]"
            label="Important Verbs"
            scene="verbs"
            tileColor="border-[#A9EBCF] bg-[#E2FAF0] text-[#0E4735]"
          />
          <SmallTile
            icon={LifeBuoy}
            iconColor="bg-[#F58A0B]"
            label="Survival Italian"
            scene="survival"
            tileColor="border-[#F5D85A] bg-[#FFF4CC] text-[#5B3A06]"
          />
        </div>
        <WideTile
          icon={BriefcaseBusiness}
          iconColor="bg-[#1F7AEA]"
          label="Career Tracks"
          scene="career"
          tileColor="border-[#B4DDFB] bg-[#E6F3FF] text-[#14486F]"
        />
        <div className="grid grid-cols-2 gap-3">
          <SmallTile
            icon={FileQuestion}
            iconColor="bg-[#8242E8]"
            label="CEFR Level Test"
            tileColor="border-[#D6C8FB] bg-[#F1ECFF] text-[#3D2080]"
          />
          <SmallTile
            icon={BadgeCheck}
            iconColor="bg-[#F4512F]"
            label="CILS"
            tileColor="border-[#F9C5CC] bg-[#FFF0EE] text-[#7A1B2B]"
          />
        </div>

        <span className="flex items-baseline justify-between pt-1">
          <span className="text-base font-extrabold">Daily Streak</span>
          <span className="text-[11px] font-bold text-[#8A4B0B]">
            Weekly Goal: 6 / 7
          </span>
        </span>
        <div className="rounded-[1.4rem] border-b-[3px] border-[#C2410C] bg-[linear-gradient(100deg,#EA580C,#F59E0B)] p-4 text-white">
          <span className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-full bg-white text-[#EA580C]">
              <Flame fill="currentColor" size={18} />
            </span>
            <span className="flex-1 text-[15px] font-extrabold">
              21 Day Streak
            </span>
            <span className="rounded-full bg-[#B8430A] px-2.5 py-1 text-[11px] font-bold">
              340 XP
            </span>
          </span>
          <span className="mt-3 flex justify-between">
            {weekDays.map((day, index) => (
              <span
                className="grid justify-items-center gap-1 text-[10px] font-bold"
                key={index}
              >
                <span
                  className={`grid size-6 place-items-center rounded-full ${
                    index < 6 ? "bg-white text-[#EA580C]" : "bg-[#B8430A]"
                  }`}
                >
                  {index < 6 && <Check size={13} strokeWidth={3} />}
                </span>
                {day}
              </span>
            ))}
          </span>
        </div>

        <div className="rounded-[1.4rem] border-b-[3px] border-[#F6CBDD] bg-[#FDECF3] p-3 text-[#8C1A4B]">
          <span className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#DB2777] text-white">
              <Target size={18} />
            </span>
            <span className="flex-1 text-[13px] font-bold">
              Daily Challenges
            </span>
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold">
              2 / 3
            </span>
          </span>
          <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-white">
            <span className="block h-full w-2/3 rounded-full bg-[#DB2777]" />
          </span>
        </div>
      </div>
      <div aria-hidden="true">
        <AppInnerScreens />
      </div>
    </div>
  );
}
