/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "recharts", "date-fns"],
  },
  outputFileTracingExcludes: {
    "/*": [
      "node_modules/@vitest/**",
      "node_modules/vitest/**",
      "node_modules/memfs/**",
    ],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.loom.com",
      },
      {
        protocol: "https",
        hostname: "cdn.loom.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // Scripts: Vercel, HubSpot (all regions/services), Google Analytics, LinkedIn, Facebook
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.vercel-insights.com https://va.vercel-scripts.com https://*.hs-scripts.com https://*.hs-analytics.net https://*.hs-banner.com https://*.hsforms.com https://*.hubspot.com https://*.hscollectedforms.net https://*.hubspotusercontent.com https://*.usemessages.com https://www.googletagmanager.com https://www.google-analytics.com https://snap.licdn.com https://connect.facebook.net",
              // Styles
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              // Fonts
              "font-src 'self' https://fonts.gstatic.com",
              // Images: Loom, HubSpot, Google, LinkedIn, Facebook tracking pixels
              "img-src 'self' data: blob: https://cdn.loom.com https://*.loom.com https://*.hsforms.com https://*.hubspot.com https://www.google-analytics.com https://px.ads.linkedin.com https://www.facebook.com https://track.hubspot.com",
              // Connect: API calls to Vercel, HubSpot (all services), Google
              "connect-src 'self' https://cdn.vercel-insights.com https://va.vercel-scripts.com https://vitals.vercel-insights.com https://*.hubspot.com https://*.hsforms.com https://*.hscollectedforms.net https://*.hs-analytics.net https://*.hs-banner.com https://api.hubapi.com https://www.google-analytics.com https://region1.google-analytics.com",
              // Frames: Loom, HubSpot
              "frame-src https://www.loom.com https://*.hubspot.com https://*.hsforms.com",
              "object-src 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
        ],
      },
    ]
  },
}

export default nextConfig
