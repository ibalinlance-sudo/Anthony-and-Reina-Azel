import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a test build go to a separate folder (NEXT_DIST_DIR=.next-verify) without touching a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // The dashboard's photo library lists these folders at runtime, so ship them with its server code.
  outputFileTracingIncludes: {
    "/dashboard": ["./public/images/portrait/*.webp", "./public/images/landscape/*.webp"],
  },
};

export default nextConfig;
