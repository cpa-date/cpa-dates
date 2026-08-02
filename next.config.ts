import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All profile photos are now uploaded files served from /public/uploads,
  // so no remote image domains are needed.
  // better-sqlite3 is a native addon; keep it out of the server bundle so
  // Next.js requires it directly at runtime instead of trying to trace it.
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;
