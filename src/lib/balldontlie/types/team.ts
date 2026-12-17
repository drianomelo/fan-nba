import type { z } from "zod";
import type { teamSchema, teamsResponseSchema } from "../schemas/team.schema";

export type TeamDTO = z.infer<typeof teamSchema>;

export type TeamsResponse = z.infer<typeof teamsResponseSchema>;
