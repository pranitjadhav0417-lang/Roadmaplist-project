import type { NextConfig } from "next";

/** Express API (see `npm run dev`). Override if the API runs elsewhere. */
const backendOrigin = (
  process.env.BACKEND_ORIGIN ?? "http://127.0.0.1:5000"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendOrigin}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
