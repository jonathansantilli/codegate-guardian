import type { NextConfig } from "next";

const basePath = process.env.IS_DEMO === "1" ? "/demo" : "";

const nextConfig: NextConfig = {
  ...(basePath
    ? {
        basePath,
        assetPrefix: "/demo-assets",
        redirects: async () => [
          {
            source: "/",
            destination: basePath,
            permanent: false,
            basePath: false,
          },
        ],
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // Emits a self-contained server bundle for the Docker runtime image.
  output: "standalone",
  cacheComponents: true,
  // Next 16.4 asks for this to be stated once cacheComponents is on. `false`
  // is what leaving it unset already means - prefetching as it was - and only
  // silences the warning. Turning it on changes what links prefetch, which is
  // a decision to take on its own, not as part of a dependency bump.
  partialPrefetching: false,
  devIndicators: false,
  poweredByHeader: false,
  reactCompiler: true,
  logging: {
    fetches: {
      fullUrl: false,
    },
    incomingRequests: false,
  },
  images: {
    // Nothing here is served through the image optimizer: the console renders
    // no remote imagery, and a self-hosted instance should not need one.
    unoptimized: true,
  },
  experimental: {
    prefetchInlining: true,
    cachedNavigations: true,
    inlineCss: true,
    turbopackFileSystemCacheForDev: true,
  },
};

export default nextConfig;
