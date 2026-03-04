import { describe, it, expect } from "vitest"
import {
  getSlidesByIds,
  generateViewerUrl,
  slidesRegistry,
  categoryLabels,
  SlideConfig,
  SlideCategory,
} from "../slides-registry"

describe("slides-registry", () => {
  describe("getSlidesByIds", () => {
    it("should return slides for valid IDs", () => {
      const result = getSlidesByIds(["title", "problem"])
      expect(result.length).toBe(2)
      expect(result[0].id).toBe("title")
      expect(result[1].id).toBe("problem")
    })

    it("should filter out invalid IDs", () => {
      const result = getSlidesByIds(["title", "invalid", "problem"])
      expect(result.length).toBe(2)
      expect(result.map((s) => s.id)).toEqual(["title", "problem"])
    })

    it("should return empty array for all invalid IDs", () => {
      const result = getSlidesByIds(["invalid1", "invalid2"])
      expect(result).toEqual([])
    })

    it("should return empty array for empty input", () => {
      const result = getSlidesByIds([])
      expect(result).toEqual([])
    })

    it("should maintain order of valid IDs", () => {
      const result = getSlidesByIds(["contact", "title", "market"])
      expect(result.map((s) => s.id)).toEqual(["contact", "title", "market"])
    })

    it("should handle duplicate IDs", () => {
      const result = getSlidesByIds(["title", "title", "problem"])
      expect(result.length).toBe(3)
      expect(result[0].id).toBe("title")
      expect(result[1].id).toBe("title")
    })

    it("should return slides with all required properties", () => {
      const result = getSlidesByIds(["title"])
      expect(result[0]).toMatchObject({
        id: "title",
        title: expect.any(String),
        description: expect.any(String),
        category: expect.any(String),
        component: expect.any(Function),
      })
    })

    it("should return all slides when given all valid IDs", () => {
      const allIds = slidesRegistry.map((s) => s.id)
      const result = getSlidesByIds(allIds)
      expect(result.length).toBe(slidesRegistry.length)
    })
  })

  describe("generateViewerUrl", () => {
    it("should generate URL with single slide ID", () => {
      const url = generateViewerUrl(["title"])
      expect(url).toBe("/showcase/slides/view?slides=title")
    })

    it("should generate URL with multiple slide IDs", () => {
      const url = generateViewerUrl(["title", "problem", "solution"])
      expect(url).toBe("/showcase/slides/view?slides=title,problem,solution")
    })

    it("should generate URL with empty array", () => {
      const url = generateViewerUrl([])
      expect(url).toBe("/showcase/slides/view?slides=")
    })

    it("should preserve order of IDs in URL", () => {
      const url = generateViewerUrl(["contact", "title", "market"])
      expect(url).toBe("/showcase/slides/view?slides=contact,title,market")
    })

    it("should not validate IDs (pass through any strings)", () => {
      const url = generateViewerUrl(["invalid", "also-invalid"])
      expect(url).toBe("/showcase/slides/view?slides=invalid,also-invalid")
    })

    it("should handle IDs with special characters", () => {
      const url = generateViewerUrl(["business-model"])
      expect(url).toBe("/showcase/slides/view?slides=business-model")
    })
  })

  describe("slidesRegistry data integrity", () => {
    it("should have unique IDs", () => {
      const ids = slidesRegistry.map((s) => s.id)
      const uniqueIds = new Set(ids)
      expect(ids.length).toBe(uniqueIds.size)
    })

    it("should have valid categories", () => {
      const validCategories: SlideCategory[] = [
        "intro",
        "problem",
        "solution",
        "traction",
        "business",
        "team",
        "closing",
        "bridge",
        "internal",
        "linkedin",
      ]
      slidesRegistry.forEach((slide) => {
        expect(validCategories).toContain(slide.category)
      })
    })

    it("should have all required properties for each slide", () => {
      slidesRegistry.forEach((slide: SlideConfig) => {
        expect(slide.id).toBeDefined()
        expect(typeof slide.id).toBe("string")
        expect(slide.title).toBeDefined()
        expect(typeof slide.title).toBe("string")
        expect(slide.description).toBeDefined()
        expect(typeof slide.description).toBe("string")
        expect(slide.category).toBeDefined()
        expect(slide.component).toBeDefined()
        expect(typeof slide.component).toBe("function")
      })
    })

    it("should have non-empty titles and descriptions", () => {
      slidesRegistry.forEach((slide) => {
        expect(slide.title.length).toBeGreaterThan(0)
        expect(slide.description.length).toBeGreaterThan(0)
      })
    })

    it("should have expected number of slides", () => {
      expect(slidesRegistry.length).toBe(33)
    })

    it("should include all expected slide IDs", () => {
      const expectedIds = [
        "title",
        "problem",
        "solution",
        "product",
        "traction",
        "market",
        "business-model",
        "team",
        "contact",
        "bridge-title",
        "bridge-traction",
        "bridge-vision",
        "bridge-ask",
        "q1-title",
        "q1-start",
        "q1-today",
        "q1-pipeline",
        "q1-revenue-goal",
        "q1-product-roadblocks",
        "q1-product-targets",
        "q1-team-growth",
        "q1-financial",
        "q1-summary",
        "linkedin-title",
        "linkedin-emotions",
        "linkedin-selfies",
        "linkedin-numbers",
        "linkedin-do-not-think",
        "linkedin-progress",
        "linkedin-tagging",
        "linkedin-news-first",
        "linkedin-checklist",
        "linkedin-metrics",
      ]
      const actualIds = slidesRegistry.map((s) => s.id)
      expectedIds.forEach((id) => {
        expect(actualIds).toContain(id)
      })
    })
  })

  describe("categoryLabels", () => {
    it("should have labels for all categories", () => {
      const expectedCategories: SlideCategory[] = [
        "intro",
        "problem",
        "solution",
        "traction",
        "business",
        "team",
        "closing",
        "bridge",
        "internal",
        "linkedin",
      ]
      expectedCategories.forEach((category) => {
        expect(categoryLabels[category]).toBeDefined()
        expect(typeof categoryLabels[category]).toBe("string")
        expect(categoryLabels[category].length).toBeGreaterThan(0)
      })
    })

    it("should have capitalized labels", () => {
      Object.values(categoryLabels).forEach((label) => {
        expect(label[0]).toBe(label[0].toUpperCase())
      })
    })
  })
})
