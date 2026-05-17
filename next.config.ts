import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["@reown/appkit"],
  },
  // Turbopack-specific config (Next.js 15+/16)
  turbopack: {
    // Alias wagmi's internal virtual 'accounts' module to an empty stub.
    // wagmi v2.19+ imports this lazily in its experimental "tempo" API.
    resolveAlias: {
      accounts: "./src/lib/accounts-stub.ts",
    },
  },
  webpack: (config) => {
    // Same alias for regular webpack builds
    config.resolve = config.resolve ?? {};
    config.resolve.alias = {
      ...(config.resolve.alias as Record<string, string> ?? {}),
      accounts: path.resolve("./src/lib/accounts-stub.ts"),
    };
    return config;
  },
};

export default nextConfig;
