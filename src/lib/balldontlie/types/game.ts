import type { z } from "zod";
import type { gameSchema, gamesResponseSchema } from "../schemas/game.schema";

export type GameDTO = z.infer<typeof gameSchema>;

export type GamesResponse = z.infer<typeof gamesResponseSchema>;
