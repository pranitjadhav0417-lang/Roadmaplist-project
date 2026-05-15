const PREFIX = "roadmap-progress:";

export type RoadmapProgress = {
  minutesStudied: number;
};

export function progressStorageKey(roadmapId: string) {
  return `${PREFIX}${roadmapId}`;
}

export function loadProgress(roadmapId: string): RoadmapProgress {
  if (typeof window === "undefined") return { minutesStudied: 0 };
  try {
    const raw = window.localStorage.getItem(progressStorageKey(roadmapId));
    if (!raw) return { minutesStudied: 0 };
    const parsed = JSON.parse(raw) as Partial<RoadmapProgress>;
    const n = Number(parsed.minutesStudied);
    return { minutesStudied: Number.isFinite(n) && n >= 0 ? n : 0 };
  } catch {
    return { minutesStudied: 0 };
  }
}

export function saveProgress(roadmapId: string, data: RoadmapProgress) {
  if (typeof window === "undefined") return;
  const minutesStudied = Math.max(0, Math.floor(data.minutesStudied));
  window.localStorage.setItem(
    progressStorageKey(roadmapId),
    JSON.stringify({ minutesStudied })
  );
}
