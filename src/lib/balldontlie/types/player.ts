import type { z } from "zod";
import type {
  playerSchema,
  playersResponseSchema,
} from "../schemas/player.schema";

export type PlayerDTO = z.infer<typeof playerSchema>;

export type PlayersResponse = z.infer<typeof playersResponseSchema>;
