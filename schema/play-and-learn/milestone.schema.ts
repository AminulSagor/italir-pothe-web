import { z } from "zod";

export const milestoneFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Milestone title must be at least 3 characters.")
    .max(120, "Milestone title can have at most 120 characters."),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters.")
    .max(500, "Description can have at most 500 characters."),
  iconName: z.string().min(1, "Pick a milestone icon."),
  status: z.enum(["live", "draft"]),
});

export type MilestoneFormValues = z.infer<typeof milestoneFormSchema>;
