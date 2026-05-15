"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useUserEdcoinBalance } from "../lib/userEdcoins";
import type { RoadmapItem } from "../lib/roadmap";
import { formatTime, levelForItem } from "../lib/roadmap";

type SortKey =
  | "none"
  | "title_asc"
  | "title_desc"
  | "coins_desc"
  | "coins_asc"
  | "time_desc"
  | "time_asc";

type Props = {
  data: RoadmapItem[];
  loading: boolean;
};

export default function RoadmapsSheet({ data, loading }: Props) {
  const userEdcoins = useUserEdcoinBalance();
  const [fTitle, setFTitle] = useState("");
  const [fCategory, setFCategory] = useState("");
  const [fLevel, setFLevel] = useState("");
  const [fDuration, setFDuration] = useState("");
  const [fTime, setFTime] = useState("");
  const [fEdMin, setFEdMin] = useState("");
  const [fEdMax, setFEdMax] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("none");

  const categories = useMemo(() => {
    const s = new Set(data.map((d) => d.category));
    return Array.from(s).sort();
  }, [data]);

  const filtered = useMemo(() => {
    const t = fTitle.trim().toLowerCase();
    const dur = fDuration.trim().toLowerCase();
    const tim = fTime.trim().toLowerCase();
    const min = fEdMin.trim() === "" ? null : Number(fEdMin);
    const max = fEdMax.trim() === "" ? null : Number(fEdMax);

    let list = data.filter((item) => {
      if (t && !item.roadmap_title.toLowerCase().includes(t)) return false;
      if (fCategory && item.category !== fCategory) return false;
      if (fLevel && levelForItem(item) !== fLevel) return false;
      const durStr = formatTime(item.total_time).toLowerCase();
      if (dur && !durStr.includes(dur)) return false;
      const mins = `${item.total_time}`.toLowerCase();
      const hrs = (item.total_time / 60).toFixed(1);
      if (
        tim &&
        !mins.includes(tim) &&
        !durStr.includes(tim) &&
        !hrs.includes(tim)
      )
        return false;
      if (min !== null && !Number.isNaN(min) && item.total_edcoins < min)
        return false;
      if (max !== null && !Number.isNaN(max) && item.total_edcoins > max)
        return false;
      return true;
    });

    const sorted = [...list];
    switch (sortKey) {
      case "title_asc":
        sorted.sort((a, b) =>
          a.roadmap_title.localeCompare(b.roadmap_title, undefined, {
            sensitivity: "base",
          })
        );
        break;
      case "title_desc":
        sorted.sort((a, b) =>
          b.roadmap_title.localeCompare(a.roadmap_title, undefined, {
            sensitivity: "base",
          })
        );
        break;
      case "coins_asc":
        sorted.sort((a, b) => a.total_edcoins - b.total_edcoins);
        break;
      case "coins_desc":
        sorted.sort((a, b) => b.total_edcoins - a.total_edcoins);
        break;
      case "time_asc":
        sorted.sort((a, b) => a.total_time - b.total_time);
        break;
      case "time_desc":
        sorted.sort((a, b) => b.total_time - a.total_time);
        break;
      default:
        break;
    }
    return sorted;
  }, [
    data,
    fTitle,
    fCategory,
    fLevel,
    fDuration,
    fTime,
    fEdMin,
    fEdMax,
    sortKey,
  ]);

  const totalHrs = useMemo(
    () =>
      Math.round(
        filtered.reduce((s, r) => s + r.total_time, 0) / 60
      ),
    [filtered]
  );

  const inputClass =
    "w-full min-w-0 rounded-lg border border-gray-200 bg-white px-2.5 py-2 text-sm font-medium text-gray-900 outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200";

  return (
    <div className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-gray-100 px-4 py-4 sm:gap-3 sm:px-6">
        <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-950 shadow-sm">
          {filtered.length} roadmaps
        </span>
        <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-bold text-sky-900 shadow-sm">
          {totalHrs} learning hrs
        </span>
        <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-900 shadow-sm">
          {filtered.length} free
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-900 px-4 py-2 text-sm font-bold text-amber-300 shadow-sm">
          <span aria-hidden className="text-base">
            🪙
          </span>
          {userEdcoins.toLocaleString()} your edcoins
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse text-left text-base">
          <thead>
            <tr className="border-b-2 border-gray-200 bg-gray-50 text-sm font-bold uppercase tracking-wide text-gray-800 sm:text-[0.95rem]">
              <th className="sticky top-0 z-10 w-12 border-b-2 border-gray-200 bg-gray-50 px-2 py-3.5 text-center sm:py-4">
                #
              </th>
              <th className="sticky top-0 z-10 min-w-[220px] border-b-2 border-gray-200 bg-gray-50 px-3 py-3.5 sm:py-4">
                Roadmap title
              </th>
              <th className="sticky top-0 z-10 min-w-[130px] border-b-2 border-gray-200 bg-gray-50 px-3 py-3.5 sm:py-4">
                Category
              </th>
              <th className="sticky top-0 z-10 min-w-[120px] border-b-2 border-gray-200 bg-gray-50 px-3 py-3.5 sm:py-4">
                Level
              </th>
              <th className="sticky top-0 z-10 min-w-[120px] border-b-2 border-gray-200 bg-gray-50 px-3 py-3.5 sm:py-4">
                Duration
              </th>
              <th className="sticky top-0 z-10 min-w-[100px] border-b-2 border-gray-200 bg-gray-50 px-3 py-3.5 sm:py-4">
                Time (min)
              </th>
              <th className="sticky top-0 z-10 min-w-[140px] border-b-2 border-gray-200 bg-gray-50 px-3 py-3.5 sm:py-4">
                Sort
              </th>
              <th className="sticky top-0 z-10 min-w-[110px] border-b-2 border-gray-200 bg-gray-50 px-3 py-3.5 sm:py-4">
                Edcoins
              </th>
              <th className="sticky top-0 z-10 w-[110px] border-b-2 border-gray-200 bg-gray-50 px-3 py-3.5 text-center sm:py-4">
                Action
              </th>
            </tr>
            <tr className="border-b border-gray-200 bg-gray-100/80 text-sm font-semibold text-gray-800">
              <th className="px-1 py-2.5" />
              <th className="px-2 py-2.5">
                <input
                  className={inputClass}
                  placeholder="Filter title…"
                  value={fTitle}
                  onChange={(e) => setFTitle(e.target.value)}
                  aria-label="Filter by roadmap title"
                />
              </th>
              <th className="px-2 py-2.5">
                <select
                  className={inputClass}
                  value={fCategory}
                  onChange={(e) => setFCategory(e.target.value)}
                  aria-label="Filter by category"
                >
                  <option value="">All categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </th>
              <th className="px-2 py-2.5">
                <select
                  className={inputClass}
                  value={fLevel}
                  onChange={(e) => setFLevel(e.target.value)}
                  aria-label="Filter by level"
                >
                  <option value="">All levels</option>
                  <option value="Basic">Basic</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </th>
              <th className="px-2 py-2.5">
                <input
                  className={inputClass}
                  placeholder="e.g. hrs"
                  value={fDuration}
                  onChange={(e) => setFDuration(e.target.value)}
                  aria-label="Filter by duration text"
                />
              </th>
              <th className="px-2 py-2.5">
                <input
                  className={inputClass}
                  placeholder="min / hrs"
                  value={fTime}
                  onChange={(e) => setFTime(e.target.value)}
                  aria-label="Filter by time"
                />
              </th>
              <th className="px-2 py-2.5">
                <select
                  className={inputClass}
                  value={sortKey}
                  onChange={(e) => setSortKey(e.target.value as SortKey)}
                  aria-label="Sort rows"
                >
                  <option value="none">Default</option>
                  <option value="title_asc">Title A → Z</option>
                  <option value="title_desc">Title Z → A</option>
                  <option value="coins_desc">ED coins ↓</option>
                  <option value="coins_asc">ED coins ↑</option>
                  <option value="time_desc">Time ↓</option>
                  <option value="time_asc">Time ↑</option>
                </select>
              </th>
              <th className="px-2 py-2.5">
                <div className="flex gap-1.5">
                  <input
                    className={`${inputClass} flex-1`}
                    inputMode="numeric"
                    placeholder="Min"
                    value={fEdMin}
                    onChange={(e) => setFEdMin(e.target.value)}
                    aria-label="Minimum edcoins"
                  />
                  <input
                    className={`${inputClass} flex-1`}
                    inputMode="numeric"
                    placeholder="Max"
                    value={fEdMax}
                    onChange={(e) => setFEdMax(e.target.value)}
                    aria-label="Maximum edcoins"
                  />
                </div>
              </th>
              <th className="px-2 py-2.5" />
            </tr>
          </thead>
          <tbody className="font-[var(--font-geist-sans)]">
            {loading && (
              <>
                {Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    {Array.from({ length: 9 }).map((__, j) => (
                      <td key={j} className="px-2 py-3">
                        <div className="h-4 animate-pulse rounded bg-gray-100" />
                      </td>
                    ))}
                  </tr>
                ))}
              </>
            )}

            {!loading &&
              filtered.map((item, index) => (
                <tr
                  key={item._id ?? `${item.roadmap_title}-${index}`}
                  className="border-b border-gray-100 odd:bg-white even:bg-gray-50/60 hover:bg-amber-50/40"
                >
                  <td className="px-2 py-3 text-center text-sm font-bold tabular-nums text-gray-600">
                    {index + 1}
                  </td>
                  <td className="max-w-[300px] px-3 py-3">
                    {item._id ? (
                      <Link
                        href={`/roadmaps/${String(item._id)}`}
                        className="text-left text-base font-semibold leading-snug text-sky-800 underline-offset-2 hover:text-sky-900 hover:underline"
                      >
                        {item.roadmap_title}
                      </Link>
                    ) : (
                      <span className="text-base font-semibold text-gray-900">
                        {item.roadmap_title}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 text-base font-semibold text-gray-800">
                    {item.category}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-sm font-bold ${
                        levelForItem(item) === "Basic"
                          ? "bg-sky-100 text-sky-800"
                          : levelForItem(item) === "Intermediate"
                            ? "bg-indigo-100 text-indigo-800"
                            : "bg-slate-200 text-slate-800"
                      }`}
                    >
                      {levelForItem(item)}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-base font-semibold text-gray-800">
                    {formatTime(item.total_time)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-base font-bold tabular-nums text-gray-900">
                    {item.total_time}
                  </td>
                  <td className="px-3 py-3 text-base font-semibold text-gray-400">
                    —
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-base font-bold tabular-nums text-gray-900">
                    <span className="mr-1.5 inline-flex items-center text-lg text-amber-500">
                      🪙
                    </span>
                    {item.total_edcoins.toLocaleString()}
                  </td>
                  <td className="px-3 py-3 text-center">
                    {item._id ? (
                      <Link
                        href={`/roadmaps/${String(item._id)}`}
                        className="inline-block rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-gray-900 shadow-sm transition hover:bg-amber-500"
                      >
                        Open
                      </Link>
                    ) : (
                      <span
                        className="inline-block cursor-not-allowed rounded-full bg-gray-200 px-4 py-2 text-sm font-bold text-gray-500"
                        title="Roadmap id missing — cannot open progress"
                      >
                        Open
                      </span>
                    )}
                  </td>
                </tr>
              ))}

            {!loading && filtered.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="px-6 py-16 text-center text-base font-medium text-gray-600"
                >
                  No rows match your filters. Clear column filters or widen your
                  search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
