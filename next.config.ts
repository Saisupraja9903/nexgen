import type { NextConfig } from "next";

/**
 * Fully static build: `next build` writes plain HTML/CSS/JS to `out/`.
 * No Node server, database, backend or CMS is needed to host it.
 */
const nextConfig: NextConfig = {
  // Keep the dev watcher and production builds from overwriting each other's cache.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  outputFileTracingRoot: process.cwd(),
  onDemandEntries: { maxInactiveAge: 10 * 60 * 1000, pagesBufferLength: 12 },
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Static export cannot use the on-demand image optimiser.
    // Photos in /public are pre-sized and compressed instead.
    unoptimized: true,
  },
};

export default nextConfig;
