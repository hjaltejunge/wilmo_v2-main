import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import fs from "fs"
import matter from "gray-matter"

// Mock server-only to prevent it from throwing in test environment
vi.mock("server-only", () => ({}))

// Mock fs module
vi.mock("fs", () => ({
  default: {
    readFileSync: vi.fn(),
    readdirSync: vi.fn(),
  },
}))

// Mock gray-matter
vi.mock("gray-matter", () => ({
  default: vi.fn(),
}))

// Import after mocking
import { getAllNewsEntries, getNewsEntryBySlug, getAllNewsSlugs } from "../news-data"

describe("news-data", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe("getAllNewsEntries", () => {
    it("should return parsed news entries", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-01-launch.md",
        "2024-11-15-update.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("mock content")

      vi.mocked(matter)
        .mockReturnValueOnce({
          data: {
            title: "Launch Announcement",
            excerpt: "We launched!",
            date: "2024-12-01",
            category: "announcement",
          },
          content: "Full content here",
        } as unknown as matter.GrayMatterFile<string>)
        .mockReturnValueOnce({
          data: {
            title: "Product Update",
            excerpt: "New features",
            date: "2024-11-15",
            category: "product",
          },
          content: "Update content",
        } as unknown as matter.GrayMatterFile<string>)

      const result = getAllNewsEntries()

      expect(result.length).toBe(2)
      // Should be sorted by date descending
      expect(result[0].slug).toBe("launch")
      expect(result[1].slug).toBe("update")
    })

    it("should derive slug from filename by removing date prefix", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-25-christmas-special.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter).mockReturnValue({
        data: {
          title: "Christmas Special",
          excerpt: "Holiday news",
          date: "2024-12-25",
          category: "announcement",
        },
        content: "Holiday content",
      } as unknown as matter.GrayMatterFile<string>)

      const result = getAllNewsEntries()

      expect(result[0].slug).toBe("christmas-special")
    })

    it("should filter out non-markdown files", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-01-news.md",
        "readme.txt",
        "image.png",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter).mockReturnValue({
        data: {
          title: "News",
          excerpt: "News excerpt",
          date: "2024-12-01",
          category: "announcement",
        },
        content: "Content",
      } as unknown as matter.GrayMatterFile<string>)

      const result = getAllNewsEntries()

      expect(result.length).toBe(1)
    })

    it("should return empty array when directory does not exist", () => {
      vi.mocked(fs.readdirSync).mockImplementation(() => {
        throw new Error("ENOENT")
      })

      const result = getAllNewsEntries()

      expect(result).toEqual([])
    })

    it("should sort entries by date descending", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-01-01-oldest.md",
        "2024-12-01-newest.md",
        "2024-06-15-middle.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter)
        .mockReturnValueOnce({
          data: { title: "Oldest", excerpt: "", date: "2024-01-01", category: "announcement" },
          content: "",
        } as unknown as matter.GrayMatterFile<string>)
        .mockReturnValueOnce({
          data: { title: "Newest", excerpt: "", date: "2024-12-01", category: "announcement" },
          content: "",
        } as unknown as matter.GrayMatterFile<string>)
        .mockReturnValueOnce({
          data: { title: "Middle", excerpt: "", date: "2024-06-15", category: "announcement" },
          content: "",
        } as unknown as matter.GrayMatterFile<string>)

      const result = getAllNewsEntries()

      expect(result[0].title).toBe("Newest")
      expect(result[1].title).toBe("Middle")
      expect(result[2].title).toBe("Oldest")
    })

    it("should use default category when not provided", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-01-news.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter).mockReturnValue({
        data: { title: "News", excerpt: "Excerpt" },
        content: "Content",
      } as unknown as matter.GrayMatterFile<string>)

      const result = getAllNewsEntries()

      expect(result[0].category).toBe("announcement")
    })

    it("should handle missing title and excerpt", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-01-news.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter).mockReturnValue({
        data: { date: "2024-12-01" },
        content: "Content",
      } as unknown as matter.GrayMatterFile<string>)

      const result = getAllNewsEntries()

      expect(result[0].title).toBe("")
      expect(result[0].excerpt).toBe("")
    })

    it("should format date as ISO string date part", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-01-news.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter).mockReturnValue({
        data: { title: "News", excerpt: "", date: "2024-12-15T10:30:00Z", category: "announcement" },
        content: "Content",
      } as unknown as matter.GrayMatterFile<string>)

      const result = getAllNewsEntries()

      expect(result[0].date).toBe("2024-12-15")
    })
  })

  describe("getNewsEntryBySlug", () => {
    it("should return entry for existing slug", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-01-target-news.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter).mockReturnValue({
        data: { title: "Target News", excerpt: "Found it", date: "2024-12-01", category: "announcement" },
        content: "Content",
      } as unknown as matter.GrayMatterFile<string>)

      const result = getNewsEntryBySlug("target-news")

      expect(result).toBeDefined()
      expect(result?.slug).toBe("target-news")
      expect(result?.title).toBe("Target News")
    })

    it("should return undefined for non-existent slug", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-01-existing.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter).mockReturnValue({
        data: { title: "Existing", excerpt: "", date: "2024-12-01", category: "announcement" },
        content: "",
      } as unknown as matter.GrayMatterFile<string>)

      const result = getNewsEntryBySlug("non-existent")

      expect(result).toBeUndefined()
    })
  })

  describe("getAllNewsSlugs", () => {
    it("should return all slugs", () => {
      vi.mocked(fs.readdirSync).mockReturnValue([
        "2024-12-01-first.md",
        "2024-11-15-second.md",
      ] as unknown as ReturnType<typeof fs.readdirSync>)

      vi.mocked(fs.readFileSync).mockReturnValue("content")

      vi.mocked(matter)
        .mockReturnValueOnce({
          data: { title: "First", excerpt: "", date: "2024-12-01", category: "announcement" },
          content: "",
        } as unknown as matter.GrayMatterFile<string>)
        .mockReturnValueOnce({
          data: { title: "Second", excerpt: "", date: "2024-11-15", category: "announcement" },
          content: "",
        } as unknown as matter.GrayMatterFile<string>)

      const result = getAllNewsSlugs()

      expect(result).toContain("first")
      expect(result).toContain("second")
    })

    it("should return empty array when no news entries", () => {
      vi.mocked(fs.readdirSync).mockImplementation(() => {
        throw new Error("ENOENT")
      })

      const result = getAllNewsSlugs()

      expect(result).toEqual([])
    })
  })
})
