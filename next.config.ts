import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    // Keep Turbopack rooted on this project (avoids picking up parent lockfiles)
    root: path.join(__dirname),
  },
};

export default nextConfig;
