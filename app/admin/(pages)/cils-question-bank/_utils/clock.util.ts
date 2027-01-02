/** 85 gives "01:25". */
export const formatClock = (seconds: number): string => {
  const whole = Math.floor(seconds);

  return [Math.floor(whole / 60), whole % 60].map((part) => String(part).padStart(2, "0")).join(":");
};

/** "1:25" and "00:01:25" become "01:25". Other texts stay as they are. */
export const normalizeClock = (text: string): string => {
  const match = text.trim().match(/^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})$/);

  if (!match) return text.trim();
  const [, hours, minutes, seconds] = match;
  return [Number(hours ?? 0) * 60 + Number(minutes), Number(seconds)]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
};
