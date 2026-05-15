"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { RoadmapItem } from "../lib/roadmap";
import {
  cardTag,
  formatTime,
  levelForItem,
  pseudoLearners,
  skillsBlurb,
} from "../lib/roadmap";

type Props = {
  items: RoadmapItem[];
  loading: boolean;
};

function levelPill(item: RoadmapItem) {
  const level = levelForItem(item);
  const styles = {
    Basic: "bg-sky-100 text-sky-800",
    Intermediate: "bg-indigo-100 text-indigo-800",
    Advanced: "bg-slate-200 text-slate-800",
  } as const;
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[level]}`}>
      {level}
    </span>
  );
}

export default function SuggestedRoadmaps({ items, loading }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});

  const bumpLike = (key: string) => {
    setLikes((prev) => ({ ...prev, [key]: (prev[key] ?? 12) + 1 }));
  };

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="px-4 pb-28 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Suggested Roadmaps
          </h2>
          <Link
            href="/roadmaps"
            className="inline-flex w-fit max-w-full items-center gap-1.5 self-start rounded-full border border-amber-200 bg-amber-50/80 px-4 py-1.5 text-sm font-semibold text-amber-900 shadow-sm transition hover:border-amber-300 hover:bg-amber-100/90 hover:text-amber-950 sm:self-auto"
          >
            <span className="whitespace-nowrap">All free · 500+ roadmaps</span>
            <span className="text-xs font-bold text-amber-600" aria-hidden>
              →
            </span>
          </Link>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scrollBy(1)}
            className="absolute -right-1 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-md transition hover:bg-gray-50 lg:flex"
            aria-label="Scroll right"
          >
            →
          </button>

          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {loading &&
              Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-[420px] min-w-[280px] max-w-[300px] flex-shrink-0 snap-start animate-pulse rounded-2xl bg-white shadow"
                >
                  <div className="dash-card-thumb h-40 rounded-t-2xl opacity-60" />
                  <div className="space-y-3 p-4">
                    <div className="h-4 w-3/4 rounded bg-gray-200" />
                    <div className="h-3 w-full rounded bg-gray-100" />
                    <div className="h-3 w-5/6 rounded bg-gray-100" />
                  </div>
                </div>
              ))}

            {!loading &&
              items.map((item, index) => {
                const key = item._id ?? `${item.roadmap_title}-${index}`;
                const likeCount = likes[key] ?? 12 + (index % 8);
                return (
                  <article
                    key={key}
                    className="flex min-w-[280px] max-w-[300px] flex-shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_30px_-12px_rgba(17,24,39,0.12)]"
                  >
                    <div className="relative h-40 flex-shrink-0 overflow-hidden rounded-t-2xl dash-card-thumb">
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold text-gray-900 shadow-sm">
                        {cardTag(index)}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="line-clamp-2 text-base font-bold leading-snug text-gray-900">
                        {item.roadmap_title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-gray-500">
                        {skillsBlurb(item.category)}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gray-600">
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2 py-1">
                          🕐 {formatTime(item.total_time)}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 font-medium text-amber-900">
                          🪙 {item.total_edcoins}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2 py-1">
                          👥 {pseudoLearners(item.roadmap_title)}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        {levelPill(item)}
                        <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400">
                          Badge
                        </span>
                      </div>
                      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
                        <button
                          type="button"
                          onClick={() => bumpLike(key)}
                          className="flex items-center gap-1.5 text-sm text-gray-600 transition hover:text-red-500"
                        >
                          <span className="text-lg leading-none">♥</span>
                          <span className="font-medium">{likeCount}</span>
                        </button>
                        <button
                          type="button"
                          className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-500"
                        >
                          Enroll
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
          </div>

          {!loading && items.length > 0 && (
            <div className="mt-2 flex justify-center gap-1.5">
              {items.slice(0, 8).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-gray-800" : "bg-gray-300"}`}
                />
              ))}
            </div>
          )}

          {!loading && items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center text-gray-500">
              No roadmaps match your search.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
