"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardNav from "./components/DashboardNav";
import FloatingWidgets from "./components/FloatingWidgets";
import GreetingHero from "./components/GreetingHero";
import SuggestedRoadmaps from "./components/SuggestedRoadmaps";
import TopTicker from "./components/TopTicker";
import { roadmapsApiUrl } from "./lib/api";
import type { RoadmapItem } from "./lib/roadmap";

const displayName =
  process.env.NEXT_PUBLIC_LEARNER_NAME?.trim() || "Learner";

export default function Home() {
  const [data, setData] = useState<RoadmapItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    fetch(roadmapsApiUrl())
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: RoadmapItem[]) => {
        if (!cancelled) setData(Array.isArray(json) ? json : []);
      })
      .catch(() => {
        if (!cancelled) {
          setError(
            "Could not load roadmaps. From the project folder run `npm run dev` (starts Next + API). Ensure `MONGO_URI` is set in `.env` at the project root."
          );
          setData([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return data;
    return data.filter(
      (item) =>
        item.roadmap_title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [data, search]);

  return (
    <div className="min-h-screen bg-[var(--dash-bg)] pb-8">
      <TopTicker />
      <DashboardNav search={search} onSearchChange={setSearch} />

      {error && (
        <div className="mx-auto mt-4 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {error}
          </div>
        </div>
      )}

      <GreetingHero displayName={displayName} />
      <SuggestedRoadmaps items={filtered} loading={loading} />
      <FloatingWidgets />
    </div>
  );
}
