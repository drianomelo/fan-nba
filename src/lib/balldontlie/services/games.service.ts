import "server-only";

import { cacheLife } from "next/cache";
import { fetchNBA } from "../client";
import { gamesResponseSchema } from "../schemas/game.schema";

interface GetGamesParams {
  cursor?: number;
  perPage?: number;
  season?: number;
  date?: string;
  teamId?: number;
}

export async function getGames({
  cursor,
  perPage = 25,
  season,
  date,
  teamId,
}: GetGamesParams = {}) {
  "use cache";

  cacheLife("hours");

  const params = new URLSearchParams();

  params.set("per_page", String(perPage));

  if (cursor !== undefined) {
    params.set("cursor", String(cursor));
  }

  if (season !== undefined) {
    params.append("seasons[]", String(season));
  }

  if (date) {
    params.append("dates[]", date);
  }

  if (teamId !== undefined) {
    params.append("team_ids[]", String(teamId));
  }

  return fetchNBA(`/games?${params.toString()}`, gamesResponseSchema);
}
