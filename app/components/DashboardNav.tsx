"use client";

import Link from "next/link";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;
};

export default function DashboardNav({ search, onSearchChange }: Props) {
  return (
    <div className="px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-full border border-gray-200/80 bg-white px-4 py-3 shadow-[0_10px_40px_-12px_rgba(17,24,39,0.12)] sm:flex-row sm:items-center sm:gap-3 sm:px-5">
        <div className="flex flex-shrink-0 items-center gap-2">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-gray-900"
          >
            ed
            <span className="relative inline-block align-middle">
              <span
                className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-amber-400 via-sky-500 to-fuchsia-500 opacity-90"
                aria-hidden
              />
              <span className="relative inline-flex h-[1.1em] w-[1.1em] items-center justify-center rounded-full bg-white text-[0.55em] font-black text-gray-900">
                q
              </span>
            </span>
            uest
          </Link>
          <Link
            href="/roadmaps"
            className="hidden items-center gap-1 rounded-full bg-amber-400 px-3 py-1.5 text-sm font-semibold text-gray-900 shadow-sm sm:inline-flex"
          >
            Explore
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Link>
        </div>

        <div className="flex min-w-0 flex-1 items-center rounded-full bg-gray-100 px-3 py-2 sm:mx-2">
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="What do you want to learn?"
            className="min-w-0 flex-1 border-0 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-500"
          />
          <button
            type="button"
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-gray-900 text-white"
            aria-label="Search"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>

        <div className="flex flex-shrink-0 items-center justify-between gap-2 sm:justify-end sm:gap-3">
          <button
            type="button"
            className="rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-amber-400"
          >
            Pro
          </button>
          <button
            type="button"
            className="hidden text-sm font-medium text-gray-600 hover:text-gray-900 lg:inline"
          >
            Start here
          </button>
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-lg">
            🔥
            <span className="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-red-500 px-0.5 text-[10px] font-bold text-white">
              3
            </span>
          </div>
          <div
            className="h-9 w-9 rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 ring-2 ring-white"
            title="Profile"
          />
        </div>
      </div>
    </div>
  );
}
