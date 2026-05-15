"use client";

import { useUserEdcoinBalance } from "../lib/userEdcoins";

export default function FloatingWidgets() {
  const balance = useUserEdcoinBalance();

  return (
    <div className="pointer-events-none fixed bottom-6 right-4 z-40 flex flex-col items-end gap-3 sm:right-6">
      <div className="pointer-events-auto flex flex-col items-end gap-2">
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-xl shadow-lg"
          title="Shortcuts"
        >
          🐵
        </button>
        <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-lg">
          <span aria-hidden>🪙</span>
          <span>{balance.toLocaleString()}</span>
        </div>
        <button
          type="button"
          className="pointer-events-auto flex flex-col items-center gap-0.5"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-2xl shadow-lg ring-4 ring-white">
            🤖
          </span>
          <span className="text-[11px] font-semibold text-gray-700">Ask Eddy</span>
        </button>
      </div>
    </div>
  );
}
