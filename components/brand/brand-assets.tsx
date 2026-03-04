"use client"

import { motion } from "framer-motion"
import { Download, FileText, Image } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MediaAsset {
  title: string
  description: string
  icon: typeof Download
  formats?: string[]
  downloadUrl?: string
}

const mediaAssets: MediaAsset[] = [
  {
    title: "Logo",
    description: "Official Wilmo logo for digital and print use.",
    icon: Image,
    formats: ["PNG"],
    downloadUrl: "/willmo_full_v2.png",
  },
  // {
  //   title: "Brand Guidelines",
  //   description: "Complete brand guidelines including colors, typography, and usage rules.",
  //   icon: Palette,
  //   formats: ["PDF"],
  // },
  {
    title: "Press Kit",
    description: "Company fact sheet, executive bios, and product descriptions for media coverage.",
    icon: FileText,
    formats: ["PDF"],
  },
]

export function BrandAssets() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-serif font-medium text-foreground tracking-tight mb-4">
            Media Kit
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Download official Wilmo brand assets for press coverage and media use.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {mediaAssets.map((asset, index) => {
            const Icon = asset.icon
            const isAvailable = !!asset.downloadUrl
            return (
              <motion.div
                key={asset.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="p-6 bg-card border border-border rounded-sm"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-primary/10 mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-serif font-medium text-foreground mb-2">
                  {asset.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {asset.description}
                </p>
                {asset.formats && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {asset.formats.map((format) => (
                      <span
                        key={format}
                        className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-sm"
                      >
                        {format}
                      </span>
                    ))}
                  </div>
                )}
                {isAvailable ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-center"
                    asChild
                  >
                    <a href={asset.downloadUrl} download>
                      <Download className="w-4 h-4" />
                      Download
                    </a>
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full justify-center"
                    disabled
                  >
                    <Download className="w-4 h-4" />
                    Coming Soon
                  </Button>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
