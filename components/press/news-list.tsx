"use client"

import { motion } from "framer-motion"
import { ArrowRight, Calendar, ImageIcon, Linkedin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { NewsEntry, categoryLabels, categoryColors, formatDate } from "@/lib/news-types"

interface NewsListProps {
  entries: NewsEntry[]
}

export function NewsList({ entries }: NewsListProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {entries.map((entry, index) => (
            <motion.article
              key={entry.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              <Link
                href={`/press/${entry.slug}`}
                className="group block bg-card border border-border rounded-sm hover:border-primary/30 transition-colors overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row">
                  {entry.image && (
                    <div className="lg:w-64 h-48 bg-muted flex items-center justify-center shrink-0 relative overflow-hidden">
                      {entry.image === "placeholder" ? (
                        <ImageIcon className="w-8 h-8 text-muted-foreground/40" />
                      ) : (
                        <Image
                          src={entry.image}
                          alt={entry.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                  )}
                  <div className="flex-1 p-6 lg:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-medium ${categoryColors[entry.category]}`}
                          >
                            {categoryLabels[entry.category]}
                          </span>
                          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Calendar className="w-3.5 h-3.5" />
                            {formatDate(entry.date)}
                          </span>
                          {entry.linkedinUrl && (
                            <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                              <Linkedin className="w-3.5 h-3.5" />
                              LinkedIn
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-serif font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                          {entry.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {entry.excerpt}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-2 text-primary font-medium shrink-0 group-hover:translate-x-1 transition-transform">
                        Read more
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
