import type { RoadmapItem } from "./roadmap";

export type RoadmapModuleStep = {
  title: string;
  minutes: number;
  edcoins: number;
  kind: "Read" | "Start";
};

const STEP_TITLES = [
  "Roadmap overview",
  "Core concepts",
  "Practice task",
  "Assessment",
] as const;

const KINDS: RoadmapModuleStep["kind"][] = ["Read", "Read", "Start", "Start"];

/** Shares total course minutes and edcoins across four steps (matches list-style roadmaps). */
export function buildSyntheticModules(roadmap: RoadmapItem): RoadmapModuleStep[] {
  const totalM = Math.max(0, Math.floor(roadmap.total_time));
  const totalC = Math.max(0, Math.floor(roadmap.total_edcoins));
  const n = STEP_TITLES.length;
  const frac = [0.07, 0.23, 0.35, 0.35];

  let minutes: number[] =
    totalM > 0
      ? frac.map((f) => Math.max(1, Math.round(totalM * f)))
      : [0, 0, 0, 0];
  if (totalM > 0) {
    const sumM = minutes.reduce((a, b) => a + b, 0);
    minutes[n - 1] = Math.max(1, minutes[n - 1] + (totalM - sumM));
  }

  let coins: number[] =
    totalC > 0 ? frac.map((f) => Math.round(totalC * f)) : [0, 0, 0, 0];
  if (totalC > 0) {
    const sumC = coins.reduce((a, b) => a + b, 0);
    coins[n - 1] = Math.max(0, coins[n - 1] + (totalC - sumC));
  }

  return STEP_TITLES.map((title, i) => ({
    title,
    minutes: minutes[i],
    edcoins: coins[i],
    kind: KINDS[i],
  }));
}
