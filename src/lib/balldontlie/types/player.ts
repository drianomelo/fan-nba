import type { PaginatedResponse } from "./pagination";
import type { TeamDTO } from "./team";

export interface PlayerDTO {
  id: number;
  first_name: string;
  last_name: string;
  position: string;
  height: string;
  weight: string;
  jersey_number: string;
  college: string;
  country: string;
  draft_year: number | null;
  draft_round: number | null;
  draft_number: number | null;
  team: TeamDTO;
}

export type PlayersResponse = PaginatedResponse<PlayerDTO>;
