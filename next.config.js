import { readFileSync } from "node:fs";

// Old exercise and comparison URLs from the exercise catalog cleanup. "kind" groups them:
// renamed, retired-duplicate (to the exercise kept), retired-no-replacement (to /exercises), compare.
const exerciseRedirects = JSON.parse(readFileSync(new URL("./src/data/exercise-redirects.json", import.meta.url), "utf8"));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: false,
  images: {
    unoptimized: true,
    qualities: [75, 90],
    // Allow images from current domains if needed
    remotePatterns: [],
  },

  // Optimize package imports for tree-shaking
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },


};

export default nextConfig;
