/** The newest course, with the older ones shown on hover or focus. */
const StudentCourses = ({ courses }: { courses: string[] }) => {
  const [latest, ...older] = courses;

  if (!latest) return null;
  if (!older.length) return <p className="text-[11px] text-[#41493B]">{latest}</p>;

  return (
    <div tabIndex={0} className="group relative w-fit text-[11px] text-[#41493B] outline-none">
      {latest} <span className="font-bold text-[#1E4F00]">+{older.length}</span>
      <div className="absolute left-0 top-full z-20 hidden w-60 rounded-2xl border border-[#D7DCD0] bg-white p-3 shadow-lg group-hover:block group-focus:block">
        <p className="text-[10px] font-bold uppercase tracking-wide text-[#1E4F00]">Purchased courses</p>
        <ul className="mt-1 max-h-32 space-y-1 overflow-y-auto">
          {courses.map((title, index) => (
            <li key={index} className={index === 0 ? "font-bold text-[#1A1C1C]" : ""}>
              {title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default StudentCourses;
