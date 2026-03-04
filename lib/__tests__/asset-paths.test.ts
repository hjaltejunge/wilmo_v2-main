import { describe, it, expect } from "vitest"
import { existsSync } from "fs"
import path from "path"
import { BRAND, TEAM, CUSTOMERS, CASE, INTEGRATIONS, INVESTORS, NEWS, LINKEDIN, FEATURES } from "../asset-paths"

const PUBLIC_DIR = path.resolve(__dirname, "../../public")

function checkAssetExists(assetPath: string) {
  const fullPath = path.join(PUBLIC_DIR, assetPath)
  return existsSync(fullPath)
}

describe("asset-paths", () => {
  describe("BRAND assets", () => {
    it("should have all brand assets present in public/", () => {
      Object.entries(BRAND).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `BRAND.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("TEAM assets", () => {
    it("should have all team assets present in public/", () => {
      Object.entries(TEAM).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `TEAM.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("CUSTOMERS assets", () => {
    it("should have all customer assets present in public/", () => {
      Object.entries(CUSTOMERS).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `CUSTOMERS.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("CASE assets", () => {
    it("should have all case study assets present in public/", () => {
      Object.entries(CASE).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `CASE.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("INTEGRATIONS assets", () => {
    it("should have all integration assets present in public/", () => {
      Object.entries(INTEGRATIONS).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `INTEGRATIONS.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("INVESTORS assets", () => {
    it("should have all investor assets present in public/", () => {
      Object.entries(INVESTORS).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `INVESTORS.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("NEWS assets", () => {
    it("should have all news assets present in public/", () => {
      Object.entries(NEWS).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `NEWS.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("LINKEDIN assets", () => {
    it("should have all LinkedIn assets present in public/", () => {
      Object.entries(LINKEDIN).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `LINKEDIN.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("FEATURES assets", () => {
    it("should have all feature assets present in public/", () => {
      Object.entries(FEATURES).forEach(([key, assetPath]) => {
        expect(checkAssetExists(assetPath), `FEATURES.${key} missing: ${assetPath}`).toBe(true)
      })
    })
  })

  describe("path format", () => {
    const allPaths = [
      ...Object.values(BRAND),
      ...Object.values(TEAM),
      ...Object.values(CUSTOMERS),
      ...Object.values(CASE),
      ...Object.values(INTEGRATIONS),
      ...Object.values(INVESTORS),
      ...Object.values(NEWS),
      ...Object.values(LINKEDIN),
      ...Object.values(FEATURES),
    ]

    it("should all start with /", () => {
      allPaths.forEach((p) => {
        expect(p.startsWith("/"), `Path does not start with /: ${p}`).toBe(true)
      })
    })

    it("should not contain double slashes", () => {
      allPaths.forEach((p) => {
        expect(p.includes("//"), `Path contains //: ${p}`).toBe(false)
      })
    })

    it("should have valid file extensions", () => {
      const validExtensions = [".png", ".webp", ".svg", ".jpg", ".jpeg", ".avif"]
      allPaths.forEach((p) => {
        const ext = path.extname(p).toLowerCase()
        expect(validExtensions.includes(ext), `Invalid extension for ${p}: ${ext}`).toBe(true)
      })
    })
  })
})
