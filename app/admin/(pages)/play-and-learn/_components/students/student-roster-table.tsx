import { CircleCheck, Clock3 } from "lucide-react";

import InitialsAvatar, { type AvatarTone } from "@/components/UI/avatars/initials-avatar";
import type { StudentProgressRow } from "@/types/play-and-learn/student-progress.type";

interface StudentRosterTableProps {
  rows: StudentProgressRow[];
}

const getProgressTone = (progress: number): { bar: string; avatar: AvatarTone } =>
  progress >= 60
    ? { bar: "bg-[#2E5A12]", avatar: "lime" }
    : { bar: "bg-[#8A5A2B]", avatar: progress >= 40 ? "orange" : "gray" };

const StudentRosterTable = ({ rows }: StudentRosterTableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[860px] text-left text-sm">
        <thead>
          <tr className="border-y border-[#EEF1EE] bg-[#F7F9F6] text-[10px] font-bold uppercase tracking-wide text-[#3A433C]">
            <th className="px-5 py-3">Learner</th>
            <th className="px-3 py-3">Region & Milestone</th>
            <th className="px-3 py-3">Milestone Progress</th>
            <th className="px-3 py-3">Completed</th>
            <th className="px-3 py-3">Active Duration</th>
            <th className="px-5 py-3 text-right">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const tone = getProgressTone(row.progress);
            const isComplete = row.status === "completed";

            return (
              <tr
                key={row.id}
                className={`border-b border-[#EEF1EE] ${isComplete ? "bg-[#EEFBE3]" : "hover:bg-[#FAFBFA]"}`}
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className={isComplete ? "[&>span]:bg-[#2E5A12] [&>span]:text-white" : ""}>
                      <InitialsAvatar initials={row.initials} tone={tone.avatar} />
                    </span>
                    <div>
                      <p className="font-bold text-[#202420]">{row.name}</p>
                      <p className="text-[11px] text-[#657069]">{row.cohort}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-xs text-[#3A433C]">
                  Region {row.region}, <br />
                  Milestone {row.milestone}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    <span className="h-1.5 w-28 overflow-hidden rounded-full bg-[#E4E9E4]">
                      <span className={`block h-full rounded-full ${tone.bar}`} style={{ width: `${row.progress}%` }} />
                    </span>
                    <span className="text-xs font-bold text-[#202420]">{row.progress}%</span>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#202420]">
                    {isComplete ? (
                      <CircleCheck className="h-3.5 w-3.5 text-[#2E5A12]" />
                    ) : (
                      <Clock3 className="h-3.5 w-3.5 text-[#657069]" />
                    )}
                    {row.completedChapters} / {row.totalChapters}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <p className="text-xs font-bold text-[#202420]">{row.activeDuration}</p>
                  <p className="text-[11px] text-[#657069]">
                    {row.weeklyDuration} · {row.lastActive}
                  </p>
                </td>
                <td className="px-5 py-3 text-right">
                  {isComplete ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#B5F27A] px-2.5 py-1 text-[10px] font-bold text-[#1F3D0C]">
                      <CircleCheck className="h-3 w-3" />
                      Completed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#DDE3DD] px-2.5 py-1 text-[10px] font-semibold text-[#3A433C]">
                      <Clock3 className="h-3 w-3" />
                      On Track
                    </span>
                  )}
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#657069]">
                No learners match your search.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentRosterTable;
