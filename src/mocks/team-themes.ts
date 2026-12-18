type TeamTheme = {
  primary: string;
  background: {
    base: string;
    gradient: string;
    noiseOpacity: number;
  };
};

export const teamThemes = {
  BOS: {
    primary: "#007A33",
    background: {
      base: "#103520",
      gradient: [
        "radial-gradient(ellipse 82% 70% at 13% 52%, #c9ddbf 0%, #c1d6b6 18%, transparent 76%)",
        "radial-gradient(ellipse 78% 70% at 78% 98%, #c0d5b8 0%, transparent 85%)",
        "linear-gradient(155deg, #214d30 0%, #092719 32%, #487954 60%, #a5c19f 100%)",
      ].join(", "),
      noiseOpacity: 0.12,
    },
  },
} satisfies Record<string, TeamTheme>;
