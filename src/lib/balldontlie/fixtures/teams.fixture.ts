import type { TeamDTO } from "../types/team";

export const celticsFixture = {
  id: 2,
  conference: "East",
  division: "Atlantic",
  city: "Boston",
  name: "Celtics",
  full_name: "Boston Celtics",
  abbreviation: "BOS",
} satisfies TeamDTO;

export const lakersFixture = {
  id: 14,
  conference: "West",
  division: "Pacific",
  city: "Los Angeles",
  name: "Lakers",
  full_name: "Los Angeles Lakers",
  abbreviation: "LAL",
} satisfies TeamDTO;

export const teamsFixture = [celticsFixture, lakersFixture];
