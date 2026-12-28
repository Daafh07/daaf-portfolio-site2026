// What each project was made for: my company ORANTIR, or school (Fontys). Confirmed by me, project by project.
export type Origin = { from: "ORANTIR" | "School"; note: string };

export const ORIGINS: Record<string, Origin | undefined> = {
  intermezzo: { from: "ORANTIR", note: "For a client" },
  internetneeds: { from: "ORANTIR", note: "Began as a private project" },
  "npulse-pave": { from: "School", note: "With a team at Fontys, for Npuls" },
  livewall: { from: "School", note: "With a team at Fontys, for Livewall" },
  pitwall: { from: "School", note: "On my own, at Fontys" },
  educheck: { from: "School", note: "With a group at Fontys" },
};
