import { z } from "zod";

export const passGoalSchema = z
  .object({
    total: z.number().int().min(1, "Add questions to the trail before setting a pass mark."),
    required: z.number().int().min(1, "Learners must answer at least 1 question correctly."),
  })
  .refine((value) => value.required <= value.total, {
    message: "The pass mark cannot exceed the number of questions.",
    path: ["required"],
  });
