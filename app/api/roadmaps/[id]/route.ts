import { NextResponse } from "next/server";

const backendOrigin = (
  process.env.BACKEND_ORIGIN ?? "http://127.0.0.1:5000"
).replace(/\/$/, "");

/**
 * Proxies GET /api/roadmaps/:id to Express so the detail page always hits the API
 * reliably (some setups had issues relying only on next.config rewrites for this path).
 */
export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id) {
    return NextResponse.json({ message: "Missing id" }, { status: 400 });
  }

  const upstream = `${backendOrigin}/api/roadmaps/${encodeURIComponent(id)}`;
  let upstreamRes: Response;
  try {
    upstreamRes = await fetch(upstream, { cache: "no-store" });
  } catch {
    return NextResponse.json(
      {
        message:
          "Could not reach the API. Run `npm run dev` so Express is up, or set BACKEND_ORIGIN in .env.",
      },
      { status: 502 }
    );
  }

  const text = await upstreamRes.text();
  const ct =
    upstreamRes.headers.get("content-type") ?? "application/json; charset=utf-8";
  return new NextResponse(text, {
    status: upstreamRes.status,
    headers: { "content-type": ct },
  });
}
