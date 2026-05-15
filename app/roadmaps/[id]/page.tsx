"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import DashboardNav from "../../components/DashboardNav";
import FloatingWidgets from "../../components/FloatingWidgets";
import TopTicker from "../../components/TopTicker";
import { roadmapByIdUrl, roadmapsApiUrl } from "../../lib/api";
import { buildSyntheticModules } from "../../lib/roadmapModules";
import type { RoadmapItem } from "../../lib/roadmap";
import type { Level } from "../../lib/roadmap";
import {
  formatTime,
  levelForItem,
  pseudoLearners,
  skillsBlurb,
} from "../../lib/roadmap";
import { loadProgress, saveProgress } from "../../lib/progressStorage";

const displayName =
  process.env.NEXT_PUBLIC_LEARNER_NAME?.trim() || "Learner";

function levelDisplayLabel(level: Level) {
  if (level === "Basic") return "Beginner level";
  if (level === "Intermediate") return "Intermediate level";
  return "Advanced level";
}

function levelToneClass(level: Level) {
  if (level === "Basic") return "text-emerald-600";
  if (level === "Intermediate") return "text-indigo-600";
  return "text-slate-700";
}

function hashRating(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h += seed.charCodeAt(i);
  return (4.5 + (h % 50) / 100).toFixed(1);
}

export default function RoadmapProgressPage() {
  const params = useParams();
  const router = useRouter();
  const modulesRef = useRef<HTMLDivElement>(null);
  const id = typeof params.id === "string" ? params.id : "";

  const [navSearch, setNavSearch] = useState("");
  const [roadmap, setRoadmap] = useState<RoadmapItem | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [minutesStudied, setMinutesStudied] = useState(0);

  useEffect(() => {
    if (!id) {
      setLoadError("Missing roadmap id.");
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoadError(null);

    (async () => {
      try {
        const res = await fetch(roadmapByIdUrl(id));
        if (res.ok) {
          const data = (await res.json()) as RoadmapItem;
          if (!cancelled) {
            setRoadmap(data);
            setMinutesStudied(loadProgress(id).minutesStudied);
          }
          return;
        }

        if (res.status === 502) {
          let msg =
            "Could not reach the API. Run `npm run dev` (Next + Express) or set BACKEND_ORIGIN in `.env`.";
          try {
            const j = (await res.json()) as { message?: string };
            if (j?.message) msg = j.message;
          } catch {
            /* ignore */
          }
          throw new Error(msg);
        }

        if (res.status === 404) {
          const listRes = await fetch(roadmapsApiUrl());
          if (listRes.ok) {
            const list = (await listRes.json()) as RoadmapItem[];
            const hit = list.find((r) => String(r._id) === id);
            if (hit) {
              if (!cancelled) {
                setRoadmap(hit);
                setMinutesStudied(loadProgress(id).minutesStudied);
              }
              return;
            }
          }
          throw new Error(
            "Roadmap not found. If you ran `npm run seed` again, IDs changed — open this roadmap from the table with a fresh link."
          );
        }

        throw new Error(`Could not load roadmap (HTTP ${res.status}).`);
      } catch (e) {
        if (!cancelled) {
          setLoadError(e instanceof Error ? e.message : "Something went wrong.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const modules = useMemo(
    () => (roadmap ? buildSyntheticModules(roadmap) : []),
    [roadmap]
  );

  const level = roadmap ? levelForItem(roadmap) : "Basic";
  const totalMinutes = roadmap?.total_time ?? 0;
  const pending = Math.max(0, totalMinutes - minutesStudied);
  const percent =
    totalMinutes <= 0
      ? 0
      : Math.min(100, Math.round((minutesStudied / totalMinutes) * 100));

  const persist = useCallback(
    (next: number) => {
      const v = Math.max(0, next);
      setMinutesStudied(v);
      if (id) saveProgress(id, { minutesStudied: v });
    },
    [id]
  );

  const scrollToModules = () => {
    modulesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[var(--dash-bg)] pb-24">
      <TopTicker />
      <DashboardNav search={navSearch} onSearchChange={setNavSearch} />

      <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6">
        <nav className="text-sm text-gray-500">
          <Link href="/" className="hover:text-gray-900">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link href="/roadmaps" className="hover:text-gray-900">
            Roadmaps
          </Link>
          <span className="mx-1.5">/</span>
          <span className="font-medium text-gray-800">
            {loading ? "…" : roadmap?.roadmap_title ?? "Roadmap"}
          </span>
        </nav>
      </div>

      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
        {loading && (
          <div className="animate-pulse space-y-4 rounded-3xl bg-white p-8 shadow-sm">
            <div className="h-24 rounded-2xl bg-amber-100" />
            <div className="h-8 w-2/3 rounded bg-gray-100" />
            <div className="h-4 w-1/2 rounded bg-gray-100" />
          </div>
        )}

        {loadError && !loading && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">
            <p className="font-medium">{loadError}</p>
            <button
              type="button"
              onClick={() => router.push("/roadmaps")}
              className="mt-4 rounded-full bg-red-100 px-4 py-2 text-sm font-semibold hover:bg-red-200"
            >
              Return to list
            </button>
          </div>
        )}

        {!loading && roadmap && (
          <article className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_12px_40px_-16px_rgba(17,24,39,0.12)]">
            <div className="flex items-center gap-4 bg-gradient-to-r from-amber-300 via-amber-200 to-amber-100 px-5 py-5 sm:px-7 sm:py-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/90 text-2xl shadow-md ring-2 ring-amber-400/40">
                🌐
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-900/80">
                  {roadmap.category}
                </p>
                <h1 className="mt-0.5 text-lg font-bold leading-snug text-gray-900 sm:text-xl">
                  {roadmap.roadmap_title}
                </h1>
              </div>
            </div>

            <div className="space-y-8 px-5 py-7 sm:px-8 sm:py-8">
              <section>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h2 className="text-base font-bold text-gray-900 sm:text-lg">
                    Overall progress
                  </h2>
                  <span className="text-sm font-bold tabular-nums text-sky-700">
                    {percent}%
                  </span>
                </div>
                <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 transition-[width] duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <ul className="mt-5 space-y-2.5 border-t border-gray-100 pt-5 text-sm text-gray-700">
                  {modules.map((m) => (
                    <li
                      key={m.title}
                      className="flex flex-wrap items-baseline justify-between gap-2"
                    >
                      <span className="font-semibold text-gray-900">
                        {m.title}
                      </span>
                      <span className="text-gray-500">
                        <span className="font-medium text-sky-600">{m.kind}</span>
                        <span className="mx-1.5 text-gray-300">|</span>
                        <span>{m.minutes} min</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="flex flex-col gap-4 border-t border-gray-100 pt-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <h2 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                    {roadmap.roadmap_title}
                  </h2>
                  <p
                    className={`mt-2 text-sm font-semibold sm:text-base ${levelToneClass(level)}`}
                  >
                    {levelDisplayLabel(level)}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-stretch gap-3 sm:items-end">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                    <span className="text-lg" aria-hidden>
                      🕐
                    </span>
                    <span>{formatTime(roadmap.total_time)} total</span>
                  </div>
                  <button
                    type="button"
                    onClick={scrollToModules}
                    className="rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-gray-800"
                  >
                    Resume learning
                  </button>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500">
                  What you will learn
                </h3>
                <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm font-medium text-gray-800 sm:text-base">
                  <li>Build practical skills in {roadmap.category}.</li>
                  <li>Work through structured milestones to completion.</li>
                  <li>
                    Earn up to{" "}
                    <strong>{roadmap.total_edcoins.toLocaleString()}</strong>{" "}
                    edcoins when you finish.
                  </li>
                </ul>
              </section>

              <section className="flex flex-wrap gap-3 rounded-2xl border border-gray-100 bg-gray-50/80 px-4 py-4 sm:gap-6 sm:px-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <span className="text-lg" aria-hidden>
                    🏅
                  </span>
                  Badge
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <span className="text-lg" aria-hidden>
                    🕐
                  </span>
                  {roadmap.total_time} Minutes
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <span className="text-lg" aria-hidden>
                    👥
                  </span>
                  {pseudoLearners(roadmap.roadmap_title)} Enrolled
                </div>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <span className="text-lg" aria-hidden>
                    ⭐
                  </span>
                  {hashRating(roadmap.roadmap_title)} Rating
                </div>
              </section>

              <section>
                <h3 className="text-sm font-bold uppercase tracking-wide text-gray-500">
                  Skills you will gain
                </h3>
                <p className="mt-2 text-sm text-gray-600 sm:text-base">
                  {skillsBlurb(roadmap.category)}
                </p>
                <span className="mt-3 inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-bold text-sky-900">
                  {roadmap.category}
                </span>
              </section>

              <section
                id="course-modules"
                ref={modulesRef}
                className="scroll-mt-24"
              >
                <h3 className="text-base font-bold text-gray-900">
                  Course modules
                </h3>
                <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200">
                  <table className="w-full border-collapse text-left text-sm sm:text-base">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50 text-xs font-bold uppercase tracking-wide text-gray-600 sm:text-sm">
                        <th className="px-4 py-3 sm:px-5">#</th>
                        <th className="px-4 py-3 sm:px-5">Module</th>
                        <th className="px-4 py-3 sm:px-5">Duration</th>
                        <th className="px-4 py-3 sm:px-5">Edcoins</th>
                      </tr>
                    </thead>
                    <tbody>
                      {modules.map((m, i) => (
                        <tr
                          key={m.title}
                          className="border-b border-gray-100 odd:bg-white even:bg-gray-50/70"
                        >
                          <td className="px-4 py-3 font-bold tabular-nums text-gray-500 sm:px-5">
                            {i + 1}
                          </td>
                          <td className="px-4 py-3 font-semibold text-gray-900 sm:px-5">
                            {m.title}
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-700 sm:px-5">
                            <span className="mr-1.5" aria-hidden>
                              🕐
                            </span>
                            {m.minutes >= 60
                              ? formatTime(m.minutes)
                              : `${m.minutes} mins`}
                          </td>
                          <td className="px-4 py-3 font-bold text-gray-900 sm:px-5">
                            <span className="mr-1 text-amber-500" aria-hidden>
                              🪙
                            </span>
                            {m.edcoins.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="rounded-2xl border border-amber-200/80 bg-amber-50/50 px-4 py-5 sm:px-6">
                <h3 className="text-sm font-bold text-gray-900">
                  Your study time ({displayName})
                </h3>
                <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                  Logged on this device only. Pending:{" "}
                  <strong>{formatTime(Math.ceil(pending))}</strong> · Studied:{" "}
                  <strong>{formatTime(Math.floor(minutesStudied))}</strong>
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => persist(minutesStudied + 15)}
                    className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-gray-900 shadow-sm hover:bg-amber-500"
                  >
                    +15 min
                  </button>
                  <button
                    type="button"
                    onClick={() => persist(minutesStudied + 60)}
                    className="rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-gray-900 shadow-sm hover:bg-amber-500"
                  >
                    +1 hour
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      totalMinutes > 0 && persist(totalMinutes)
                    }
                    className="rounded-full bg-gray-900 px-4 py-2 text-sm font-bold text-amber-300 hover:bg-gray-800"
                  >
                    Mark complete
                  </button>
                  <button
                    type="button"
                    onClick={() => persist(0)}
                    className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Reset
                  </button>
                </div>
              </section>

              <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-6">
                <button
                  type="button"
                  onClick={() => router.push("/roadmaps")}
                  className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50"
                >
                  ← Back to all roadmaps
                </button>
                <Link
                  href="/"
                  className="rounded-full px-4 py-2 text-sm font-semibold text-sky-700 hover:underline"
                >
                  Home
                </Link>
              </div>
            </div>
          </article>
        )}
      </main>

      <FloatingWidgets />
    </div>
  );
}
