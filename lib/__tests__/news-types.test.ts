import { describe, it, expect } from "vitest"
import {
  formatDate,
  categoryLabels,
  categoryColors,
  NewsCategory,
} from "../news-types"

describe("news-types", () => {
  describe("formatDate", () => {
    it("should format date string to readable format", () => {
      const result = formatDate("2024-12-01")
      expect(result).toBe("December 1, 2024")
    })

    it("should handle different dates", () => {
      expect(formatDate("2024-01-15")).toBe("January 15, 2024")
      expect(formatDate("2023-06-30")).toBe("June 30, 2023")
      expect(formatDate("2025-03-05")).toBe("March 5, 2025")
    })

    it("should handle ISO date strings", () => {
      const result = formatDate("2024-12-25T00:00:00.000Z")
      expect(result).toContain("December")
      expect(result).toContain("2024")
    })

    it("should handle date at year boundaries", () => {
      expect(formatDate("2024-01-01")).toBe("January 1, 2024")
      expect(formatDate("2024-12-31")).toBe("December 31, 2024")
    })

    it("should use en-US locale format", () => {
      // en-US format: Month Day, Year
      const result = formatDate("2024-07-04")
      expect(result).toBe("July 4, 2024")
    })
  })

  describe("categoryLabels", () => {
    it("should have labels for all news categories", () => {
      const expectedCategories: NewsCategory[] = [
        "announcement",
        "product",
        "case study",
        "milestone",
      ]
      expectedCategories.forEach((category) => {
        expect(categoryLabels[category]).toBeDefined()
        expect(typeof categoryLabels[category]).toBe("string")
      })
    })

    it("should have correct label values", () => {
      expect(categoryLabels.announcement).toBe("Announcement")
      expect(categoryLabels.product).toBe("Product Update")
      expect(categoryLabels["case study"]).toBe("Case Study")
      expect(categoryLabels.milestone).toBe("Milestone")
    })

    it("should have non-empty labels", () => {
      Object.values(categoryLabels).forEach((label) => {
        expect(label.length).toBeGreaterThan(0)
      })
    })
  })

  describe("categoryColors", () => {
    it("should have colors for all news categories", () => {
      const expectedCategories: NewsCategory[] = [
        "announcement",
        "product",
        "case study",
        "milestone",
      ]
      expectedCategories.forEach((category) => {
        expect(categoryColors[category]).toBeDefined()
        expect(typeof categoryColors[category]).toBe("string")
      })
    })

    it("should have valid Tailwind CSS classes", () => {
      Object.values(categoryColors).forEach((color) => {
        expect(color).toContain("bg-")
        expect(color).toContain("text-")
      })
    })

    it("should have correct color values", () => {
      expect(categoryColors.announcement).toBe("bg-primary/10 text-primary")
      expect(categoryColors.product).toBe("bg-blue-500/10 text-blue-600")
      expect(categoryColors["case study"]).toBe("bg-purple-500/10 text-purple-600")
      expect(categoryColors.milestone).toBe("bg-green-500/10 text-green-600")
    })
  })
})
