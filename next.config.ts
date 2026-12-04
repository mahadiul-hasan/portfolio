import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export — fast, hostable anywhere (Netlify, cPanel, GitHub Pages).
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
