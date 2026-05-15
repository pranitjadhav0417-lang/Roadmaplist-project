export type RoadmapItem = {
  _id?: string;
  roadmap_title: string;
  category: string;
  total_edcoins: number;
  total_time: number;
};

export function formatTime(minutes: number) {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins} min`;
  if (mins === 0) return `${hrs} hrs`;
  return `${hrs} hrs ${mins} min`;
}

const tagPool = ["Popular", "New", "AI", "Trending", "Pro pick"] as const;

export function cardTag(index: number) {
  return tagPool[index % tagPool.length];
}

export function pseudoLearners(seed: string) {
  let n = 0;
  for (let i = 0; i < seed.length; i++) n += seed.charCodeAt(i);
  const k = 0.8 + (n % 40) / 10;
  return `${k.toFixed(1)}k`;
}

export function skillsBlurb(category: string) {
  return `Skills you will gain: ${category} fundamentals, hands-on practice, and portfolio-ready outcomes.`;
}

export type Level = "Basic" | "Intermediate" | "Advanced";

export function levelForItem(item: RoadmapItem): Level {
  const key = item._id ?? item.roadmap_title;
  let h = 0;
  for (let i = 0; i < key.length; i++) h += key.charCodeAt(i);
  return (["Basic", "Intermediate", "Advanced"] as const)[h % 3];
}
