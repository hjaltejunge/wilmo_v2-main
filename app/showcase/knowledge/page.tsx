import type { Metadata } from "next"
import { promises as fs } from "fs"
import path from "path"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { KnowledgeViewer } from "@/components/showcase/knowledge-viewer"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export const metadata: Metadata = {
  title: "Knowledge | Wilmo",
  description: "Browse documentation and design specifications for the Wilmo platform.",
  robots: {
    index: false,
    follow: false,
  },
}

interface MarkdownFile {
  name: string
  slug: string
  content: string
}

async function getMarkdownFiles(): Promise<MarkdownFile[]> {
  const documentationPath = path.join(process.cwd(), "documentation")

  try {
    const files = await fs.readdir(documentationPath)
    const markdownFiles = files.filter((file) => file.endsWith(".md"))

    const filesWithContent = await Promise.all(
      markdownFiles.map(async (file) => {
        const filePath = path.join(documentationPath, file)
        const content = await fs.readFile(filePath, "utf-8")
        const name = file.replace(".md", "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
        const slug = file.replace(".md", "")

        return { name, slug, content }
      })
    )

    return filesWithContent
  } catch {
    return []
  }
}

export default async function KnowledgePage() {
  const files = await getMarkdownFiles()

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="pt-24 lg:pt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/showcase">Showcase</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Knowledge</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>

        {/* Hero Section */}
        <section className="pt-8 pb-8 lg:pt-12 lg:pb-12 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Documentation
              </span>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground">
                Knowledge
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Browse documentation and design specifications. Use these resources as references
                when building new features or maintaining the platform.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {files.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No documentation files found.</p>
              </div>
            ) : (
              <KnowledgeViewer files={files} />
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
