import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages, served at the root of the custom domain ninthvandal.com.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
