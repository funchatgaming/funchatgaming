import type { NextConfig } from "next";

/**
 * FUNCHATGAMING is published as a GitHub Pages *user site* from the
 * `funchatgaming.github.io` repository, so it is served from the domain root
 * (https://funchatgaming.github.io/) and needs NO basePath.
 *
 * Static export only — no server features (Server Actions, cookies, rewrites…).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
