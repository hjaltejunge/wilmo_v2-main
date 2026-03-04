import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/seo-config"

/**
 * Dynamic robots.txt Configuration
 *
 * Allows search engine indexing for public pages.
 * Blocks internal/preview routes from crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.url

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/showcase/", "/preview/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
