import type { PlayerDTO } from "../types/player";
import { celticsFixture } from "./teams.fixture";

export const playerFixture = {
  id: 172,
  first_name: "Paul",
  last_name: "George",
  position: "F",
  height: "6-8",
  weight: "230",
  jersey_number: "8",
  college: "Fresno State",
  country: "USA",
  draft_year: 2010,
  draft_round: 1,
  draft_number: 10,
  team: celticsFixture,
} satisfies PlayerDTO;

export const playerWithoutDraftFixture = {
  ...playerFixture,
  id: 999999,
  first_name: "Test",
  last_name: "Player",
  draft_year: null,
  draft_round: null,
  draft_number: null,
} satisfies PlayerDTO;
