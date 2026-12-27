import type { NextConfig } from "next";

import { createAllCanonicalHostRedirects } from "./src/config/canonical-host";
import { createSecurityHeaders } from "./src/config/security-headers";

const baseHeaders = createSecurityHeaders();
const embedHeaders = baseHeaders
  .filter((h) => h.key !== "X-Frame-Options")
  .map((h) =>
    h.key === "Content-Security-Policy"
      ? {
          ...h,
          value: h.value.replace(/frame-ancestors\s+[^;]+/i, "frame-ancestors *"),
        }
      : h,
  );

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async redirects() {
    return createAllCanonicalHostRedirects();
  },
  async headers() {
    return [
      {
        source: "/.well-known/assetlinks.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
        ],
      },
      {
        source: "/embed/:path*",
        headers: embedHeaders,
      },
      {
        source: "/((?!embed(?:/|$)).*)",
        headers: baseHeaders,
      },
    ];
  },
};

export default nextConfig;
