import "server-only";

import { cacheLife } from "next/cache";
import { fetchNBA } from "../client";
import { playersResponseSchema } from "../schemas/player.schema";

interface GetPlayersParams {
  cursor?: number;
  perPage?: number;
  search?: string;
}

export async function getPlayers({
  cursor,
  perPage = 25,
  search,
}: GetPlayersParams = {}) {
  "use cache";

  cacheLife("days");

  const params = new URLSearchParams();

  params.set("per_page", String(perPage));

  if (cursor !== undefined) {
    params.set("cursor", String(cursor));
  }

  if (search?.trim()) {
    params.set("search", search.trim());
  }

  return fetchNBA(`/players?${params.toString()}`, playersResponseSchema);
}
