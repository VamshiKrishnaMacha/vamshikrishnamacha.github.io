import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",        // Static HTML export for GitHub Pages
  trailingSlash: true,     // Required for GitHub Pages routing
  images: { unoptimized: true }, // Static export doesn't support next/image optimization
};

export default nextConfig;
