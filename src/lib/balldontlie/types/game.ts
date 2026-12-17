import type { TeamDTO } from "./team";
import type { PaginatedResponse } from "./pagination";

type TeamSide = "home" | "visitor";

type Quarter = "q1" | "q2" | "q3" | "q4";

type Overtime = "ot1" | "ot2" | "ot3";

type Period = Quarter | Overtime;

type ScoreKey = `${TeamSide}_${Period}`;

type PeriodScores = Record<ScoreKey, number | null>;

export interface GameDTO extends PeriodScores {
  id: number;
  date: string;
  season: number;
  status: string;
  status_state: string;
  period: number;
  time: string | null;
  postseason: boolean;
  postponed: boolean;
  home_team_score: number;
  visitor_team_score: number;
  datetime: string;
  home_timeouts_remaining: number | null;
  home_in_bonus: boolean | null;
  visitor_timeouts_remaining: number | null;
  visitor_in_bonus: boolean | null;
  ist_stage: unknown;
  home_team: TeamDTO;
  visitor_team: TeamDTO;
}

export type GamesResponse = PaginatedResponse<GameDTO>;
