import { describe, it, expect } from "vitest"
import {
  getCaseStudyBySlug,
  getFeaturedCaseStudies,
  getAllCaseStudies,
  caseStudies,
  CaseStudy,
} from "../case-studies-data"

describe("case-studies-data", () => {
  describe("getCaseStudyBySlug", () => {
    it("should return case study for valid slug", () => {
      const result = getCaseStudyBySlug("viamaja")
      expect(result).toBeDefined()
      expect(result?.slug).toBe("viamaja")
      expect(result?.company).toBe("Viamaja")
    })

    it("should return undefined for non-existent slug", () => {
      expect(getCaseStudyBySlug("non-existent")).toBeUndefined()
    })

    it("should return undefined for empty slug", () => {
      expect(getCaseStudyBySlug("")).toBeUndefined()
    })

    it("should be case-sensitive", () => {
      expect(getCaseStudyBySlug("VIAMAJA")).toBeUndefined()
      expect(getCaseStudyBySlug("Viamaja")).toBeUndefined()
    })

    it("should return correct case study properties", () => {
      const result = getCaseStudyBySlug("viamaja")
      expect(result).toMatchObject({
        slug: "viamaja",
        company: "Viamaja",
        industry: "E-commerce",
        featured: true,
      })
      expect(result?.stats).toBeDefined()
      expect(Array.isArray(result?.stats)).toBe(true)
    })
  })

  describe("getFeaturedCaseStudies", () => {
    it("should return only featured case studies", () => {
      const featured = getFeaturedCaseStudies()
      featured.forEach((cs) => {
        expect(cs.featured).toBe(true)
      })
    })

    it("should return an array", () => {
      const featured = getFeaturedCaseStudies()
      expect(Array.isArray(featured)).toBe(true)
    })

    it("should contain viamaja as featured", () => {
      const featured = getFeaturedCaseStudies()
      const viamaja = featured.find((cs) => cs.slug === "viamaja")
      expect(viamaja).toBeDefined()
    })

    it("should return subset of all case studies", () => {
      const featured = getFeaturedCaseStudies()
      const all = getAllCaseStudies()
      expect(featured.length).toBeLessThanOrEqual(all.length)
    })
  })

  describe("getAllCaseStudies", () => {
    it("should return all case studies", () => {
      const all = getAllCaseStudies()
      expect(all).toEqual(caseStudies)
    })

    it("should return an array", () => {
      const all = getAllCaseStudies()
      expect(Array.isArray(all)).toBe(true)
    })

    it("should return case studies with required properties", () => {
      const all = getAllCaseStudies()
      all.forEach((cs: CaseStudy) => {
        expect(cs.slug).toBeDefined()
        expect(cs.company).toBeDefined()
        expect(cs.industry).toBeDefined()
        expect(cs.headline).toBeDefined()
        expect(cs.description).toBeDefined()
        expect(cs.stats).toBeDefined()
        expect(cs.date).toBeDefined()
      })
    })

    it("should return at least one case study", () => {
      const all = getAllCaseStudies()
      expect(all.length).toBeGreaterThan(0)
    })
  })
})
