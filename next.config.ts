import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // Old thin ES/PT landing pages were removed (low-value duplicate content).
      { source: "/es/:slug*", destination: "/", permanent: true },
      { source: "/pt/:slug*", destination: "/", permanent: true },
      // Duplicate post merged into the stronger VAT guide (keyword cannibalization fix).
      { source: "/blog/uk-vat-invoice-requirements", destination: "/blog/vat-invoice-requirements-uk", permanent: true },
      // 2026-12: near-duplicate landing pages merged into the strongest page for the same intent
      // (Search Console showed them crawled/discovered but not indexed; AdSense not approved).
      { source: "/free-invoice-generator", destination: "/", permanent: true },
      { source: "/free-invoice-maker", destination: "/", permanent: true },
      { source: "/invoice-template-free", destination: "/templates", permanent: true },
      { source: "/invoice-generator-for-small-business", destination: "/small-business-invoice", permanent: true },
      { source: "/freelance-invoice-template-usa", destination: "/freelancer-invoice", permanent: true },
      { source: "/online-bill-maker", destination: "/bill-generator", permanent: true },
      { source: "/bill-format", destination: "/bill-generator", permanent: true },
      { source: "/invoice-template-canada", destination: "/invoice-generator-canada", permanent: true },
      { source: "/invoice-generator-australia-gst", destination: "/invoice-generator-australia", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;