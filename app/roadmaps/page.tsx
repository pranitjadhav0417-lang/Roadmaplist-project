"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import DashboardNav from "../components/DashboardNav";
import FloatingWidgets from "../components/FloatingWidgets";
import RoadmapsSheet from "../components/RoadmapsSheet";
import TopTicker from "../components/TopTicker";
import { roadmapsApiUrl } from "../lib/api";
import type { RoadmapItem } from "../lib/roadmap";

export default function RoadmapsPage() {
  const [data, setData] = useState<RoadmapItem[]>([]);
  const [search, setSearch] = useState("");
  const [dynamicSearch, setDynamicSearch] = useState("");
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

  const sheetInput = useMemo(() => {
    const a = search.trim().toLowerCase();
    const b = dynamicSearch.trim().toLowerCase();
    return data.filter((item) => {
      const navOk =
        !a ||
        item.roadmap_title.toLowerCase().includes(a) ||
        item.category.toLowerCase().includes(a);
      const dynOk =
        !b || item.roadmap_title.toLowerCase().includes(b);
      return navOk && dynOk;
    });
  }, [data, search, dynamicSearch]);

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

      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav className="text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-900">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <span className="font-medium text-gray-800">Roadmaps</span>
          <span className="mx-1.5">/</span>
          <span className="text-gray-600">All roadmap list</span>
        </nav>

        <div className="mt-6 flex flex-col gap-4 rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Explore 500+ Roadmaps
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
              Use the top search for a quick pass, then narrow rows with the
              spreadsheet filters below — by title, category, level, duration,
              minutes, edcoins, or sort order.
            </p>
          </div>
          <div className="w-full shrink-0 lg:max-w-sm">
            <label className="sr-only" htmlFor="dynamic-roadmap-search">
              Dynamic search by roadmap title
            </label>
            <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-2 shadow-inner">
              <span className="text-gray-400" aria-hidden>
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </span>
              <input
                id="dynamic-roadmap-search"
                type="search"
                value={dynamicSearch}
                onChange={(e) => setDynamicSearch(e.target.value)}
                placeholder="Dynamic search by roadmap title…"
                className="min-w-0 flex-1 border-0 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>

        <div className="mt-8">
          <RoadmapsSheet data={sheetInput} loading={loading} />
        </div>
      </section>

      <FloatingWidgets />
    </div>
  );
}
