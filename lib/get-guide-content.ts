import fs from "fs"
import path from "path"

export function getGuideContent(slug: string): string | null {
  try {
    const guidePath = path.join(process.cwd(), "content", "guides", `${slug}.md`)
    const content = fs.readFileSync(guidePath, "utf-8")
    return content
  } catch {
    return null
  }
}

export function getAllGuideSlugs(): string[] {
  try {
    const guidesDir = path.join(process.cwd(), "content", "guides")
    const files = fs.readdirSync(guidesDir)
    return files
      .filter((file) => file.endsWith(".md"))
      .map((file) => file.replace(".md", ""))
  } catch {
    return []
  }
}
