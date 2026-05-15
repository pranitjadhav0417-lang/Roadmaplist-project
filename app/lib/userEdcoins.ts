"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "edquest-user-edcoins";

/** Shown until `localStorage` is read on the client (avoids hydration mismatch). */
export const DEFAULT_USER_EDCOINS = 4444;

function readBalance(): number {
  if (typeof window === "undefined") return DEFAULT_USER_EDCOINS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null || raw === "") return DEFAULT_USER_EDCOINS;
    const n = Number.parseInt(raw, 10);
    if (!Number.isFinite(n) || n < 0) return DEFAULT_USER_EDCOINS;
    return n;
  } catch {
    return DEFAULT_USER_EDCOINS;
  }
}

/** Persist balance and notify other components / tabs. */
export function setUserEdcoinBalance(next: number) {
  if (typeof window === "undefined") return;
  const v = Math.max(0, Math.floor(next));
  window.localStorage.setItem(STORAGE_KEY, String(v));
  window.dispatchEvent(new Event("edquest-edcoins"));
}

export function useUserEdcoinBalance() {
  const [balance, setBalance] = useState(DEFAULT_USER_EDCOINS);

  useEffect(() => {
    const sync = () => setBalance(readBalance());
    sync();
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) sync();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("edquest-edcoins", sync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("edquest-edcoins", sync);
    };
  }, []);

  return balance;
}
