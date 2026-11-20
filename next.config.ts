import type { NextConfig } from "next";

/**
 * Fully static build: `next build` writes plain HTML/CSS/JS to `out/`.
 * No Node server, database, backend or CMS is needed to host it.
 */
const nextConfig: NextConfig = {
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
