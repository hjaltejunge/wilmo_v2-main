export type NewsCategory = "announcement" | "product" | "case study" | "milestone"

export interface NewsEntry {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  category: NewsCategory
  image?: string
  linkedinUrl?: string
}

export const categoryLabels: Record<NewsCategory, string> = {
  announcement: "Announcement",
  product: "Product Update",
  "case study": "Case Study",
  milestone: "Milestone",
}

export const categoryColors: Record<NewsCategory, string> = {
  announcement: "bg-primary/10 text-primary",
  product: "bg-blue-500/10 text-blue-600",
  "case study": "bg-purple-500/10 text-purple-600",
  milestone: "bg-green-500/10 text-green-600",
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
