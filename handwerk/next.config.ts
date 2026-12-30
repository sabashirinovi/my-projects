import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }] },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
