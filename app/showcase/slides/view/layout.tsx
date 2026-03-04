import type { Metadata } from "next"
import { Suspense } from "react"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Presentation | Wilmo",
  description: "View a curated selection of Wilmo investor slides.",
  openGraph: {
    title: "Presentation | Wilmo",
    description: "View a curated selection of Wilmo investor slides.",
    url: `${siteConfig.url}/showcase/slides/view`,
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function ViewerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <Suspense fallback={<ViewerLoading />}>{children}</Suspense>
}

function ViewerLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="mt-4 text-sm text-muted-foreground">Loading presentation...</p>
      </div>
    </div>
  )
}
