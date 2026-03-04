"use client"

import { motion } from "framer-motion"
import { Calendar, ImageIcon, Linkedin } from "lucide-react"
import Image from "next/image"
import { NewsEntry, categoryLabels, categoryColors, formatDate } from "@/lib/news-types"
import ReactMarkdown from "react-markdown"

interface NewsContentProps {
  entry: NewsEntry
}

export function NewsContent({ entry }: NewsContentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-medium ${categoryColors[entry.category]}`}
        >
          {categoryLabels[entry.category]}
        </span>
        <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="w-3.5 h-3.5" />
          {formatDate(entry.date)}
        </span>
      </div>

      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground mb-6">
        {entry.title}
      </h1>

      <p className="text-lg text-muted-foreground leading-relaxed mb-8">
        {entry.excerpt}
      </p>

      {entry.linkedinUrl && (
        <a
          href={entry.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-border text-sm font-medium text-muted-foreground hover:text-[#0A66C2] hover:border-[#0A66C2]/30 transition-colors mb-8"
        >
          <Linkedin className="w-4 h-4" />
          Read on LinkedIn
        </a>
      )}

      <div className="pb-8 mb-12 border-b border-border" />

      {entry.image && (
        <div className="w-full bg-muted rounded-sm flex items-center justify-center mb-12 relative overflow-hidden aspect-[3/2]">
          {entry.image === "placeholder" ? (
            <div className="h-64 sm:h-80 flex items-center justify-center w-full">
              <ImageIcon className="w-12 h-12 text-muted-foreground/40" />
            </div>
          ) : (
            <Image
              src={entry.image}
              alt={entry.title}
              fill
              className="object-cover rounded-sm"
            />
          )}
        </div>
      )}

      <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-medium prose-headings:tracking-tight prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-muted-foreground prose-p:leading-relaxed prose-strong:text-foreground prose-strong:font-medium prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-ul:text-muted-foreground prose-li:marker:text-primary prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground prose-blockquote:not-italic">
        <ReactMarkdown>{entry.content}</ReactMarkdown>
      </div>
    </motion.div>
  )
}
