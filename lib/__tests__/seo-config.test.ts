import { describe, it, expect } from "vitest"
import {
  generatePageTitle,
  getCanonicalUrl,
  getOgImageUrl,
  truncateDescription,
  parseKeywords,
  shouldNoIndex,
  siteConfig,
  noIndexPages,
} from "../seo-config"

describe("seo-config", () => {
  describe("generatePageTitle", () => {
    it("should append site name to page title", () => {
      expect(generatePageTitle("About")).toBe("About | Wilmo")
    })

    it("should not duplicate site name if already present", () => {
      expect(generatePageTitle("Wilmo - Dashboard")).toBe("Wilmo - Dashboard")
    })

    it("should return title without site name when includeSiteName is false", () => {
      expect(generatePageTitle("Custom Title", false)).toBe("Custom Title")
    })

    it("should handle empty title", () => {
      expect(generatePageTitle("")).toBe(" | Wilmo")
    })

    it("should detect site name anywhere in the title", () => {
      expect(generatePageTitle("Welcome to Wilmo")).toBe("Welcome to Wilmo")
    })
  })

  describe("getCanonicalUrl", () => {
    it("should create canonical URL with leading slash", () => {
      expect(getCanonicalUrl("/about")).toBe("https://wilmo.ai/about")
    })

    it("should add leading slash if missing", () => {
      expect(getCanonicalUrl("about")).toBe("https://wilmo.ai/about")
    })

    it("should handle root path", () => {
      expect(getCanonicalUrl("/")).toBe("https://wilmo.ai/")
    })

    it("should handle nested paths", () => {
      expect(getCanonicalUrl("/integrations/shopify")).toBe(
        "https://wilmo.ai/integrations/shopify"
      )
    })

    it("should handle empty path", () => {
      expect(getCanonicalUrl("")).toBe("https://wilmo.ai/")
    })
  })

  describe("getOgImageUrl", () => {
    it("should return default OG image when no params provided", () => {
      expect(getOgImageUrl()).toBe(`${siteConfig.url}${siteConfig.ogImage}`)
    })

    it("should generate URL with title param", () => {
      const url = getOgImageUrl({ title: "Test Title" })
      expect(url).toContain("/api/og?")
      expect(url).toContain("title=Test+Title")
    })

    it("should generate URL with description param", () => {
      const url = getOgImageUrl({ description: "Test description" })
      expect(url).toContain("description=Test+description")
    })

    it("should generate URL with type param", () => {
      const url = getOgImageUrl({ type: "integration" })
      expect(url).toContain("type=integration")
    })

    it("should generate URL with multiple params", () => {
      const url = getOgImageUrl({
        title: "Title",
        description: "Desc",
        type: "guide",
      })
      expect(url).toContain("title=Title")
      expect(url).toContain("description=Desc")
      expect(url).toContain("type=guide")
    })

    it("should handle special characters in params", () => {
      const url = getOgImageUrl({ title: "Test & Demo" })
      expect(url).toContain("title=Test+%26+Demo")
    })
  })

  describe("truncateDescription", () => {
    it("should not truncate text shorter than max length", () => {
      expect(truncateDescription("Short text")).toBe("Short text")
    })

    it("should truncate text longer than default max length (160)", () => {
      const longText = "a".repeat(200)
      const result = truncateDescription(longText)
      expect(result.length).toBe(160)
      expect(result.endsWith("...")).toBe(true)
    })

    it("should truncate to custom max length", () => {
      const text = "This is a test description"
      const result = truncateDescription(text, 15)
      expect(result.length).toBe(15)
      expect(result.endsWith("...")).toBe(true)
    })

    it("should handle text exactly at max length", () => {
      const text = "a".repeat(160)
      expect(truncateDescription(text)).toBe(text)
    })

    it("should trim whitespace before adding ellipsis", () => {
      const text = "This is a test   " + "a".repeat(150)
      const result = truncateDescription(text, 20)
      expect(result).not.toMatch(/\s+\.\.\.$/);
    })

    it("should handle empty string", () => {
      expect(truncateDescription("")).toBe("")
    })
  })

  describe("parseKeywords", () => {
    it("should return array as-is", () => {
      const keywords = ["seo", "testing", "vitest"]
      expect(parseKeywords(keywords)).toEqual(keywords)
    })

    it("should parse comma-separated string", () => {
      expect(parseKeywords("seo, testing, vitest")).toEqual([
        "seo",
        "testing",
        "vitest",
      ])
    })

    it("should trim whitespace from parsed keywords", () => {
      expect(parseKeywords("  seo  ,  testing  ")).toEqual(["seo", "testing"])
    })

    it("should handle single keyword string", () => {
      expect(parseKeywords("seo")).toEqual(["seo"])
    })

    it("should handle empty string", () => {
      expect(parseKeywords("")).toEqual([""])
    })

    it("should handle empty array", () => {
      expect(parseKeywords([])).toEqual([])
    })
  })

  describe("shouldNoIndex", () => {
    it("should return true for paths in noIndexPages", () => {
      expect(shouldNoIndex("/preview")).toBe(true)
      expect(shouldNoIndex("/casehero")).toBe(true)
      expect(shouldNoIndex("/herohero")).toBe(true)
      expect(shouldNoIndex("/timelines")).toBe(true)
    })

    it("should return true for nested noIndex paths", () => {
      expect(shouldNoIndex("/preview/dialogue")).toBe(true)
      expect(shouldNoIndex("/preview/heroes")).toBe(true)
      expect(shouldNoIndex("/preview/migration-designs")).toBe(true)
    })

    it("should return true for paths starting with noIndex paths", () => {
      expect(shouldNoIndex("/preview/any-sub-path")).toBe(true)
      expect(shouldNoIndex("/casehero/test")).toBe(true)
    })

    it("should return false for regular pages", () => {
      expect(shouldNoIndex("/")).toBe(false)
      expect(shouldNoIndex("/about")).toBe(false)
      expect(shouldNoIndex("/pricing")).toBe(false)
      expect(shouldNoIndex("/integrations")).toBe(false)
    })

    it("should return false for similar but different paths", () => {
      // Note: paths starting with /preview will match due to startsWith behavior
      // Only paths that don't start with any noIndexPages entry should return false
      expect(shouldNoIndex("/case-hero")).toBe(false)
      expect(shouldNoIndex("/pre")).toBe(false) // doesn't fully match /preview
      expect(shouldNoIndex("/prev")).toBe(false)
    })

    it("should match paths that start with noIndex path (startsWith behavior)", () => {
      // This tests the current implementation behavior
      // /previews starts with /preview, so it matches
      expect(shouldNoIndex("/previews")).toBe(true)
      expect(shouldNoIndex("/preview-test")).toBe(true)
    })

    it("should handle all noIndexPages entries", () => {
      noIndexPages.forEach((page) => {
        expect(shouldNoIndex(page)).toBe(true)
      })
    })
  })
})
