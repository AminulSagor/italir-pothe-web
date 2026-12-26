import { z } from "zod";

export const resultDelaySchema = z.object({
  minutes: z
    .number()
    .int("Delay must be a whole number of minutes.")
    .min(1, "Delay must be at least 1 minute.")
    .max(1440, "Delay cannot exceed 24 hours."),
});
