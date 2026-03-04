"use client"

import { useState } from "react"
import ReactMarkdown, { Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { cn } from "@/lib/utils"
import { FileText, ChevronRight } from "lucide-react"

interface MarkdownFile {
  name: string
  slug: string
  content: string
}

interface KnowledgeViewerProps {
  files: MarkdownFile[]
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-serif font-semibold text-foreground mt-8 mb-4 first:mt-0">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-serif font-semibold text-foreground mt-8 mb-4 pb-2 border-b border-border">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-serif font-medium text-foreground mt-6 mb-3">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-lg font-semibold text-foreground mt-4 mb-2">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="text-base text-foreground leading-7 mb-4">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-outside ml-6 mb-4 space-y-2 text-foreground">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-outside ml-6 mb-4 space-y-2 text-foreground">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="text-base leading-7">
      {children}
    </li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">
      {children}
    </strong>
  ),
  em: ({ children }) => (
    <em className="italic">
      {children}
    </em>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  code: ({ children, className }) => {
    const isBlock = className?.includes("language-")
    if (isBlock) {
      return (
        <code className="text-sm">
          {children}
        </code>
      )
    }
    return (
      <code className="bg-secondary text-foreground px-1.5 py-0.5 rounded-sm text-sm font-mono">
        {children}
      </code>
    )
  },
  pre: ({ children }) => (
    <pre className="bg-secondary border border-border rounded-sm p-4 overflow-x-auto mb-4 text-sm">
      {children}
    </pre>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-4">
      {children}
    </blockquote>
  ),
  hr: () => (
    <hr className="border-border my-8" />
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-4">
      <table className="w-full border-collapse border border-border text-sm">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-secondary">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="border border-border px-4 py-2 text-left font-semibold">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-border px-4 py-2">
      {children}
    </td>
  ),
}

export function KnowledgeViewer({ files }: KnowledgeViewerProps) {
  const [selectedFile, setSelectedFile] = useState<MarkdownFile>(files[0])

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0">
        <div className="sticky top-32">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Documents
          </h2>
          <nav className="space-y-1">
            {files.map((file) => (
              <button
                key={file.slug}
                onClick={() => setSelectedFile(file)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 text-left text-sm rounded-sm transition-colors",
                  selectedFile.slug === file.slug
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground border border-transparent"
                )}
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span className="truncate">{file.name}</span>
                {selectedFile.slug === file.slug && (
                  <ChevronRight className="h-4 w-4 ml-auto shrink-0" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <article className="bg-card border border-border rounded-sm p-6 lg:p-10">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {selectedFile.content}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  )
}
