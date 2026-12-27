import { z } from "zod";

export const regionFormSchema = z.object({
  title: z.string().trim().min(3, "Region title must be at least 3 characters."),
  category: z.string().trim().min(2, "Add a scenario category tag."),
  capacity: z.number().int().min(2, "A region needs at least 2 milestones.").max(3, "A region holds at most 3 milestones."),
  status: z.enum(["live", "draft"]),
  iconName: z.string().min(1, "Pick a scenario icon."),
});

export type RegionFormValues = z.infer<typeof regionFormSchema>;
