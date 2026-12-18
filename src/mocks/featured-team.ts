import { teamThemes } from "./team-themes";

export const featuredTeam = {
  team: {
    id: 2,
    name: "Celtics",
    city: "Boston",
    abbreviation: "BOS",
    conference: "East",
    logo: "/images/teams/BOS.png",
    theme: teamThemes.BOS,
  },

  player: {
    id: 172,
    name: "Paul George",
    image: "/images/players/172.webp",
  },

  lastGame: {
    opponent: "Knicks",
    opponentAbbreviation: "NYK",
    teamScore: 125,
    opponentScore: 110,
    date: "2026-12-17",
    highlightsUrl: null,
  },

  season: {
    wins: 32,
    losses: 12,
    conferencePosition: 2,
  },
};
