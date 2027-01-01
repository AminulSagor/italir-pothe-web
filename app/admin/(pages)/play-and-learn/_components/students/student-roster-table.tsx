import { CircleCheck, Clock3, Timer } from "lucide-react";

import type { StudentProgressRow } from "@/types/play-and-learn/student-progress.type";

import { formatDuration, formatLastActive } from "../../_utils/activity-time.util";
import StudentCourses from "./student-courses";

interface StudentRosterTableProps {
  rows: StudentProgressRow[];
}

const getTone = (progress: number): { bar: string; icon: string; avatar: string } => {
  if (progress >= 100) return { bar: "bg-[#1E4F00]", icon: "text-[#1E4F00]", avatar: "bg-[#1E4F00] text-white" };
  if (progress >= 50) return { bar: "bg-[#1E4F00]", icon: "text-[#1E4F00]", avatar: "bg-[#ADF683] text-[#1E4F00]" };
  return { bar: "bg-[#8A4B00]", icon: "text-[#8A4B00]", avatar: "bg-[#FFDCBE] text-[#6B3D00]" };
};

const getInitials = (name: string) => {
  const words = name.trim().split(/\s+/);
  const letters = words.length > 1 ? [words[0], words[words.length - 1]] : words;

  return letters.map((word) => Array.from(word)[0] ?? "").join("").toUpperCase();
};

const StudentRosterTable = ({ rows }: StudentRosterTableProps) => {
  return (
    // The space below keeps the course list of the last rows visible.
    <div className="overflow-x-auto pb-24">
      <table className="w-full min-w-[900px] text-left text-sm">
        <thead>
          <tr className="border-y border-[#D7DCD0] bg-[#F3F4F3] text-[11px] font-bold uppercase tracking-wide text-[#41493B]">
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
            const tone = getTone(row.progress);
            const isComplete = row.totalMilestones > 0 && row.completedMilestones === row.totalMilestones;
            const CompletedIcon = isComplete ? CircleCheck : Clock3;

            return (
              <tr key={row.id} className={`border-b border-[#D7DCD0] ${isComplete ? "bg-[#F1FEE9]" : "bg-white"}`}>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${tone.avatar}`}
                    >
                      {getInitials(row.name)}
                    </span>
                    <div className="min-w-0">
                      <p className="font-bold text-[#1A1C1C]">{row.name}</p>
                      <StudentCourses courses={row.courses} />
                    </div>
                  </div>
                </td>
                <td className="px-3 py-4 text-sm text-[#1A1C1C]">
                  {row.milestone ? (
                    <span title={row.milestone.title}>
                      Region {row.milestone.region}, <br />
                      Milestone {row.milestone.number}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="px-3 py-4">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-32 overflow-hidden rounded-full bg-[#E4E6E2]">
                      <span className={`block h-full rounded-full ${tone.bar}`} style={{ width: `${row.progress}%` }} />
                    </span>
                    <span className="text-sm font-bold text-[#1A1C1C]">{Math.round(row.progress)}%</span>
                  </div>
                </td>
                <td className="px-3 py-4">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F3F4F3] px-2.5 py-1 text-xs font-bold text-[#1A1C1C]">
                    <CompletedIcon className={`h-3.5 w-3.5 ${tone.icon}`} />
                    {row.completedMilestones} / {row.totalMilestones}
                  </span>
                </td>
                <td className="px-3 py-4">
                  <p className="font-bold text-[#1A1C1C]">{formatDuration(row.activeSeconds)}</p>
                  <p className="text-[11px] text-[#41493B]">
                    {formatDuration(row.weekSeconds)} this wk · {formatLastActive(row.lastActiveAt)}
                  </p>
                </td>
                <td className="px-5 py-4 text-right">
                  <span
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${
                      isComplete ? "bg-[#ADF683] text-[#1E4F00]" : "bg-[#EBECE9] text-[#41493B]"
                    }`}
                  >
                    {isComplete ? <CircleCheck className="h-3.5 w-3.5" /> : <Timer className="h-3.5 w-3.5" />}
                    {isComplete ? "Completed" : "On Track"}
                  </span>
                </td>
              </tr>
            );
          })}
          {rows.length === 0 && (
            <tr>
              <td colSpan={6} className="px-5 py-10 text-center text-sm text-[#41493B]">
                No learners found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentRosterTable;
