import "server-only";

import { cacheLife } from "next/cache";
import { fetchNBA } from "../client";
import { teamsResponseSchema } from "../schemas/team.schema";

export async function getTeams() {
  "use cache";

  cacheLife("weeks");

  const response = await fetchNBA("/teams", teamsResponseSchema);

  return response.data;
}

export async function getActiveTeams() {
  const teams = await getTeams();

  return teams.filter(
    (team) => team.conference === "East" || team.conference === "West",
  );
}
