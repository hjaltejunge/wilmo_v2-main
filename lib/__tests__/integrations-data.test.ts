import { describe, it, expect } from "vitest"
import {
  getIntegrationBySlug,
  getVideoUrlBySlug,
  getIntegrationsByCategory,
  integrations,
  guideVideos,
  Integration,
  IntegrationCategory,
} from "../integrations-data"

describe("integrations-data", () => {
  describe("getIntegrationBySlug", () => {
    it("should return integration for valid slug", () => {
      const result = getIntegrationBySlug("shopify")
      expect(result).toBeDefined()
      expect(result?.slug).toBe("shopify")
      expect(result?.name).toBe("Shopify")
    })

    it("should return undefined for non-existent slug", () => {
      expect(getIntegrationBySlug("non-existent")).toBeUndefined()
    })

    it("should return undefined for empty slug", () => {
      expect(getIntegrationBySlug("")).toBeUndefined()
    })

    it("should be case-sensitive", () => {
      expect(getIntegrationBySlug("SHOPIFY")).toBeUndefined()
      expect(getIntegrationBySlug("Shopify")).toBeUndefined()
    })

    it("should return correct integration properties", () => {
      const result = getIntegrationBySlug("shopify")
      expect(result).toMatchObject({
        slug: "shopify",
        name: "Shopify",
        category: "ecommerce",
        migration: false,
      })
      expect(result?.features).toBeDefined()
      expect(Array.isArray(result?.features)).toBe(true)
    })

    it("should find integrations from different categories", () => {
      expect(getIntegrationBySlug("zendesk")?.category).toBe("migrations")
      expect(getIntegrationBySlug("shipmondo")?.category).toBe("shipping")
      expect(getIntegrationBySlug("gmail")?.category).toBe("email")
      expect(getIntegrationBySlug("peakwms")?.category).toBe("warehouse")
      expect(getIntegrationBySlug("returnflows")?.category).toBe("returns")
    })
  })

  describe("getVideoUrlBySlug", () => {
    it("should return video URL for integration with video", () => {
      const url = getVideoUrlBySlug("shopify")
      expect(url).toBe("https://www.loom.com/share/ef8e6c9a29fe42f19da3e8d9ddced764")
    })

    it("should return null for integration without video", () => {
      const url = getVideoUrlBySlug("dixa")
      expect(url).toBeNull()
    })

    it("should return video URL from guideVideos for non-integration slug", () => {
      const url = getVideoUrlBySlug("inbox")
      expect(url).toBe(guideVideos["inbox"])
    })

    it("should return null for unknown slug", () => {
      const url = getVideoUrlBySlug("unknown-slug")
      expect(url).toBeNull()
    })

    it("should return null for empty slug", () => {
      const url = getVideoUrlBySlug("")
      expect(url).toBeNull()
    })

    it("should prioritize integration video over guide video", () => {
      // Test that if an integration has a video, it returns that
      const url = getVideoUrlBySlug("zendesk")
      expect(url).toBe("https://www.loom.com/share/7469af8448e24109930ffa8c88dcfe90")
    })
  })

  describe("getIntegrationsByCategory", () => {
    it("should return all integrations when category is 'all'", () => {
      const result = getIntegrationsByCategory("all")
      expect(result).toEqual(integrations)
      expect(result.length).toBe(integrations.length)
    })

    it("should return only ecommerce integrations", () => {
      const result = getIntegrationsByCategory("ecommerce")
      expect(result.length).toBeGreaterThan(0)
      result.forEach((i) => {
        expect(i.category).toBe("ecommerce")
      })
    })

    it("should return only shipping integrations", () => {
      const result = getIntegrationsByCategory("shipping")
      expect(result.length).toBeGreaterThan(0)
      result.forEach((i) => {
        expect(i.category).toBe("shipping")
      })
    })

    it("should return only migrations integrations", () => {
      const result = getIntegrationsByCategory("migrations")
      expect(result.length).toBeGreaterThan(0)
      result.forEach((i) => {
        expect(i.category).toBe("migrations")
      })
    })

    it("should return only email integrations", () => {
      const result = getIntegrationsByCategory("email")
      expect(result.length).toBeGreaterThan(0)
      result.forEach((i) => {
        expect(i.category).toBe("email")
      })
    })

    it("should return only warehouse integrations", () => {
      const result = getIntegrationsByCategory("warehouse")
      expect(result.length).toBeGreaterThan(0)
      result.forEach((i) => {
        expect(i.category).toBe("warehouse")
      })
    })

    it("should return only returns integrations", () => {
      const result = getIntegrationsByCategory("returns")
      expect(result.length).toBeGreaterThan(0)
      result.forEach((i) => {
        expect(i.category).toBe("returns")
      })
    })

    it("should return integrations with all required properties", () => {
      const result = getIntegrationsByCategory("all")
      result.forEach((i: Integration) => {
        expect(i.slug).toBeDefined()
        expect(i.name).toBeDefined()
        expect(i.description).toBeDefined()
        expect(i.longDescription).toBeDefined()
        expect(i.category).toBeDefined()
        expect(i.iconName).toBeDefined()
        expect(i.features).toBeDefined()
        expect(typeof i.migration).toBe("boolean")
      })
    })

    it("should maintain order consistency", () => {
      const all = getIntegrationsByCategory("all")
      const ecommerce = getIntegrationsByCategory("ecommerce")

      // Find first ecommerce integration in "all" list
      const firstEcommerceInAll = all.find((i) => i.category === "ecommerce")
      expect(firstEcommerceInAll).toEqual(ecommerce[0])
    })
  })

  describe("integrations data integrity", () => {
    it("should have unique slugs", () => {
      const slugs = integrations.map((i) => i.slug)
      const uniqueSlugs = new Set(slugs)
      expect(slugs.length).toBe(uniqueSlugs.size)
    })

    it("should have valid categories", () => {
      const validCategories: IntegrationCategory[] = [
        "ecommerce",
        "shipping",
        "email",
        "warehouse",
        "returns",
        "migrations",
      ]
      integrations.forEach((i) => {
        expect(validCategories).toContain(i.category)
      })
    })

    it("should have at least one feature per integration", () => {
      integrations.forEach((i) => {
        expect(i.features.length).toBeGreaterThan(0)
      })
    })

    it("migrations integrations should have migration flag true", () => {
      const migrations = getIntegrationsByCategory("migrations")
      migrations.forEach((i) => {
        expect(i.migration).toBe(true)
      })
    })

    it("non-migration integrations should have migration flag false", () => {
      const nonMigrations = integrations.filter((i) => i.category !== "migrations")
      nonMigrations.forEach((i) => {
        expect(i.migration).toBe(false)
      })
    })
  })
})
