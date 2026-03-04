import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import fs from "fs"
import path from "path"

// Mock fs module
vi.mock("fs", () => ({
  default: {
    readFileSync: vi.fn(),
    readdirSync: vi.fn(),
  },
}))

// Import after mocking
import { getGuideContent, getAllGuideSlugs } from "../get-guide-content"

describe("get-guide-content", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe("getGuideContent", () => {
    it("should return content for existing guide", () => {
      const mockContent = "# Guide Title\n\nThis is the guide content."
      vi.mocked(fs.readFileSync).mockReturnValue(mockContent)

      const result = getGuideContent("shopify")

      expect(result).toBe(mockContent)
      expect(fs.readFileSync).toHaveBeenCalledWith(
        expect.stringContaining("shopify.md"),
        "utf-8"
      )
    })

    it("should return null for non-existent guide", () => {
      vi.mocked(fs.readFileSync).mockImplementation(() => {
        throw new Error("ENOENT: no such file or directory")
      })

      const result = getGuideContent("non-existent")

      expect(result).toBeNull()
    })

    it("should return null when file read throws error", () => {
      vi.mocked(fs.readFileSync).mockImplementation(() => {
        throw new Error("Permission denied")
      })

      const result = getGuideContent("forbidden-guide")

      expect(result).toBeNull()
    })

    it("should construct correct file path", () => {
      vi.mocked(fs.readFileSync).mockReturnValue("content")

      getGuideContent("test-guide")

      expect(fs.readFileSync).toHaveBeenCalledWith(
        expect.stringMatching(/content[/\\]guides[/\\]test-guide\.md$/),
        "utf-8"
      )
    })

    it("should handle empty slug", () => {
      vi.mocked(fs.readFileSync).mockImplementation(() => {
        throw new Error("ENOENT")
      })

      const result = getGuideContent("")

      expect(result).toBeNull()
    })

    it("should handle slug with special characters", () => {
      vi.mocked(fs.readFileSync).mockReturnValue("special content")

      const result = getGuideContent("guide-with-dashes")

      expect(result).toBe("special content")
    })
  })

  describe("getAllGuideSlugs", () => {
    it("should return array of slugs from markdown files", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "shopify.md",
        "zendesk.md",
        "gmail.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      const result = getAllGuideSlugs()

      expect(result).toEqual(["shopify", "zendesk", "gmail"])
    })

    it("should filter out non-markdown files", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "guide.md",
        "readme.txt",
        "image.png",
        "another.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      const result = getAllGuideSlugs()

      expect(result).toEqual(["guide", "another"])
    })

    it("should return empty array when directory is empty", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([])

      const result = getAllGuideSlugs()

      expect(result).toEqual([])
    })

    it("should return empty array when directory does not exist", () => {
      vi.mocked(fs.readdirSync).mockImplementation(() => {
        throw new Error("ENOENT: no such file or directory")
      })

      const result = getAllGuideSlugs()

      expect(result).toEqual([])
    })

    it("should return empty array on permission error", () => {
      vi.mocked(fs.readdirSync).mockImplementation(() => {
        throw new Error("Permission denied")
      })

      const result = getAllGuideSlugs()

      expect(result).toEqual([])
    })

    it("should strip .md extension from filenames", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "multi-word-guide.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      const result = getAllGuideSlugs()

      expect(result).toEqual(["multi-word-guide"])
    })

    it("should handle files with multiple dots in name", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "guide.v2.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      const result = getAllGuideSlugs()

      expect(result).toEqual(["guide.v2"])
    })
  })
})
