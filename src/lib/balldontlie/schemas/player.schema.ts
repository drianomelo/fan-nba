import { z } from "zod";
import { teamSchema } from "./team.schema";
import { createPaginatedSchema } from "./pagination.schema";

export const playerSchema = z.object({
  id: z.int().positive(),
  first_name: z.string(),
  last_name: z.string(),
  position: z.string(),
  height: z.string(),
  weight: z.string(),
  jersey_number: z.string(),
  college: z.string(),
  country: z.string(),
  draft_year: z.int().nullable(),
  draft_round: z.int().nullable(),
  draft_number: z.int().nullable(),
  team: teamSchema,
});

export const playersResponseSchema = createPaginatedSchema(playerSchema);
