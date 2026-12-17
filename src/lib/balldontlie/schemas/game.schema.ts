import { z } from "zod";
import { createPaginatedSchema } from "./pagination.schema";
import { teamSchema } from "./team.schema";

const periodScoreSchema = z.int().nonnegative().nullable();

export const gameSchema = z.object({
  id: z.int().positive(),
  date: z.iso.date(),
  season: z.int(),
  status: z.string(),
  status_state: z.string(),
  period: z.int().nonnegative(),
  time: z.string().nullable(),
  postseason: z.boolean(),
  postponed: z.boolean(),
  home_team_score: z.int().nonnegative(),
  visitor_team_score: z.int().nonnegative(),
  datetime: z.string(),
  home_q1: periodScoreSchema,
  home_q2: periodScoreSchema,
  home_q3: periodScoreSchema,
  home_q4: periodScoreSchema,
  home_ot1: periodScoreSchema,
  home_ot2: periodScoreSchema,
  home_ot3: periodScoreSchema,
  home_timeouts_remaining: z.int().nullable(),
  home_in_bonus: z.boolean().nullable(),
  visitor_q1: periodScoreSchema,
  visitor_q2: periodScoreSchema,
  visitor_q3: periodScoreSchema,
  visitor_q4: periodScoreSchema,
  visitor_ot1: periodScoreSchema,
  visitor_ot2: periodScoreSchema,
  visitor_ot3: periodScoreSchema,
  visitor_timeouts_remaining: z.int().nullable(),
  visitor_in_bonus: z.boolean().nullable(),
  ist_stage: z.unknown(),
  home_team: teamSchema,
  visitor_team: teamSchema,
});

export const gamesResponseSchema = createPaginatedSchema(gameSchema);
