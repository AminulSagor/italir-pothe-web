import { z } from "zod";

export const milestoneFormSchema = z.object({
  title: z.string().trim().min(3, "Milestone title must be at least 3 characters."),
  description: z.string().trim().min(20, "Description must be at least 20 characters."),
  iconName: z.string().min(1, "Pick a milestone icon."),
});

export type MilestoneFormValues = z.infer<typeof milestoneFormSchema>;
