import { z } from "zod";

export const teamSchema = z.object({
  id: z.int().positive(),
  conference: z.string(),
  division: z.string(),
  city: z.string(),
  name: z.string(),
  full_name: z.string(),
  abbreviation: z.string(),
});

export const teamsResponseSchema = z.object({
  data: z.array(teamSchema),
});