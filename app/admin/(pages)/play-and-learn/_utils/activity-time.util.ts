const DAY = 24 * 60 * 60 * 1000;

/** 51900 seconds gives "14h 25m". */
export const formatDuration = (seconds: number): string => {
  const minutes = Math.round(seconds / 60);

  return minutes < 60 ? `${minutes}m` : `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;
};

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

export const formatLastActive = (value: string): string => {
  const days = Math.round((startOfDay(new Date()) - startOfDay(new Date(value))) / DAY);

  if (days <= 0) return "Today";
  return days === 1 ? "Yesterday" : `${days}d ago`;
};
