import "server-only"
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { NewsEntry } from "./news-types"

// Re-export types for convenience in server components
export * from "./news-types"

function getNewsDirectory() {
  return path.join(process.cwd(), "content", "news")
}

export function getAllNewsEntries(): NewsEntry[] {
  try {
    const newsDir = getNewsDirectory()
    const files = fs.readdirSync(newsDir)

    const entries = files
      .filter((file) => file.endsWith(".md"))
      .map((file) => {
        const filePath = path.join(newsDir, file)
        const fileContent = fs.readFileSync(filePath, "utf-8")
        const { data, content } = matter(fileContent)

        // Derive slug from filename (e.g., "2024-12-01-wilmo-launch.md" -> "wilmo-launch")
        const slug = file.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(".md", "")

        return {
          slug,
          title: data.title || "",
          excerpt: data.excerpt || "",
          content,
          date: data.date ? new Date(data.date).toISOString().split("T")[0] : "",
          category: data.category || "announcement",
          image: data.image || undefined,
          linkedinUrl: data.linkedinUrl || undefined,
        } as NewsEntry
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return entries
  } catch {
    return []
  }
}

export function getNewsEntryBySlug(slug: string): NewsEntry | undefined {
  const entries = getAllNewsEntries()
  return entries.find((entry) => entry.slug === slug)
}

export function getAllNewsSlugs(): string[] {
  const entries = getAllNewsEntries()
  return entries.map((entry) => entry.slug)
}
