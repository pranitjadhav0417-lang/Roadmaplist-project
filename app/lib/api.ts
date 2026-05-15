/**
 * Roadmaps JSON endpoint.
 * - Default: same-origin `/api/roadmaps` (Next rewrites to Express — see `next.config.ts`).
 * - Optional: set `NEXT_PUBLIC_API_URL` to call the API directly (e.g. mobile testing).
 */
export function roadmapsApiUrl() {
  const direct = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  if (direct) return `${direct}/api/roadmaps`;
  return "/api/roadmaps";
}

export function roadmapByIdUrl(id: string) {
  const enc = encodeURIComponent(id);
  const direct = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");
  if (direct) return `${direct}/api/roadmaps/${enc}`;
  return `/api/roadmaps/${enc}`;
}
