"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { BookOpen, Copy, Check } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

interface ContentBlock {
  type: "text" | "code" | "heading" | "image"
  content: string
  alt?: string
}

interface GuideSection {
  title: string
  content: ContentBlock[]
}

interface AcademyGuideContentProps {
  guideContent: string
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="absolute top-2 right-2 p-1.5 rounded-sm bg-secondary/80 hover:bg-secondary border border-border text-muted-foreground hover:text-foreground transition-colors"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-3.5 h-3.5 text-green-600" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
    </button>
  )
}

function parseMarkdownToSections(markdown: string): GuideSection[] {
  const lines = markdown.split("\n")
  const sections: GuideSection[] = []
  let currentSection: GuideSection | null = null
  let inCodeBlock = false
  let codeBlockContent: string[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // Handle code blocks
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        // End of code block
        if (currentSection) {
          currentSection.content.push({
            type: "code",
            content: codeBlockContent.join("\n"),
          })
        }
        codeBlockContent = []
        inCodeBlock = false
      } else {
        // Start of code block
        inCodeBlock = true
      }
      continue
    }

    if (inCodeBlock) {
      codeBlockContent.push(line)
      continue
    }

    // Check for main section headers (## )
    if (line.startsWith("## ")) {
      if (currentSection && currentSection.content.length > 0) {
        sections.push(currentSection)
      }
      const title = line.replace("## ", "").trim()
      // Skip Video guide and Support sections
      if (title === "Video guide" || title === "Support") {
        currentSection = null
        continue
      }
      currentSection = { title, content: [] }
    }
    // Check for subsection headers (### )
    else if (line.startsWith("### ") && currentSection) {
      const subsectionTitle = line.replace("### ", "").trim()
      currentSection.content.push({
        type: "heading",
        content: subsectionTitle,
      })
    }
    // Add content to current section
    else if (currentSection && line.trim()) {
      let cleanLine = line.trim()
      // Parse image references ![alt](src)
      if (cleanLine.startsWith("![")) {
        const match = cleanLine.match(/!\[([^\]]*)\]\(([^)]+)\)/)
        if (match) {
          currentSection.content.push({
            type: "image",
            content: match[2],
            alt: match[1] || "",
          })
        }
        continue
      }
      // Skip horizontal rules
      if (cleanLine === "---") continue

      // Check if this is a standalone URL (likely something to copy)
      const isStandaloneUrl =
        (cleanLine.startsWith("http://") || cleanLine.startsWith("https://")) &&
        !cleanLine.includes(" ")

      if (isStandaloneUrl) {
        currentSection.content.push({
          type: "code",
          content: cleanLine,
        })
      } else {
        // Format list items
        if (cleanLine.startsWith("- ")) {
          cleanLine = `• ${cleanLine.slice(2)}`
        }
        currentSection.content.push({
          type: "text",
          content: cleanLine,
        })
      }
    }
  }

  // Add the last section
  if (currentSection && currentSection.content.length > 0) {
    sections.push(currentSection)
  }

  return sections
}

function renderContent(block: ContentBlock, idx: number) {
  if (block.type === "image") {
    return (
      <div key={idx} className="my-4 rounded-sm border border-border overflow-hidden bg-muted/30">
        <Image
          src={block.content}
          alt={block.alt || "Guide screenshot"}
          width={1920}
          height={1080}
          quality={90}
          className="w-full h-auto object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px"
        />
      </div>
    )
  }

  if (block.type === "code") {
    return (
      <div key={idx} className="relative my-3">
        <pre className="bg-secondary/70 border border-border rounded-sm p-3 pr-10 overflow-x-auto">
          <code className="text-sm font-mono text-foreground">{block.content}</code>
        </pre>
        <CopyButton text={block.content} />
      </div>
    )
  }

  if (block.type === "heading") {
    return (
      <p key={idx} className="font-semibold text-foreground mt-4 first:mt-0 text-sm">
        {block.content}
      </p>
    )
  }

  // Regular text - handle inline code
  const parts = block.content.split(/(`[^`]+`)/)
  return (
    <p key={idx} className="text-sm text-muted-foreground leading-relaxed">
      {parts.map((part, partIdx) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          const code = part.slice(1, -1)
          return (
            <code
              key={partIdx}
              className="bg-secondary/70 border border-border rounded px-1.5 py-0.5 font-mono text-xs text-foreground"
            >
              {code}
            </code>
          )
        }
        return part
      })}
    </p>
  )
}

export function AcademyGuideContent({ guideContent }: AcademyGuideContentProps) {
  const sections = parseMarkdownToSections(guideContent)

  // Filter out empty sections and organize them
  const setupSteps = sections.filter(
    (s) =>
      s.title.startsWith("Step") ||
      s.title.includes("Access") ||
      s.title.includes("Create") ||
      s.title.includes("Configure") ||
      s.title.includes("Complete") ||
      s.title.includes("Install") ||
      s.title.includes("Find") ||
      s.title.includes("Get") ||
      s.title.includes("Enter") ||
      s.title.includes("Enable") ||
      s.title.includes("Set Up") ||
      s.title.includes("Setup") ||
      s.title.includes("Add") ||
      s.title.includes("Invite")
  )

  const overview = sections.find((s) => s.title === "Overview")
  const prerequisites = sections.find((s) => s.title === "Prerequisites")
  const troubleshooting = sections.find((s) => s.title === "Troubleshooting")
  const integrationFeatures = sections.find((s) => s.title === "Integration Features")
  const securityPrivacy = sections.find((s) => s.title === "Security & Privacy")

  // Get other sections that don't fit the above categories
  const otherSections = sections.filter(
    (s) =>
      s.title !== "Overview" &&
      s.title !== "Prerequisites" &&
      s.title !== "Troubleshooting" &&
      s.title !== "Integration Features" &&
      s.title !== "Security & Privacy" &&
      !setupSteps.includes(s)
  )

  const accordionTriggerClass =
    "px-6 py-4 hover:no-underline hover:bg-secondary/50 transition-colors data-[state=open]:bg-secondary/60 data-[state=open]:border-b data-[state=open]:border-border"

  return (
    <section className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-card border border-border rounded-sm overflow-hidden">
            <Accordion type="multiple" className="w-full" defaultValue={["overview"]}>
              {/* Overview */}
              {overview && overview.content.length > 0 && (
                <AccordionItem value="overview" className="border-border">
                  <AccordionTrigger className={accordionTriggerClass}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-semibold text-foreground">Overview</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-4">
                    <div className="pl-11 space-y-2">
                      {overview.content.map((block, idx) => renderContent(block, idx))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )}

              {/* Prerequisites */}
              {prerequisites && prerequisites.content.length > 0 && (
                <AccordionItem value="prerequisites" className="border-border">
                  <AccordionTrigger className={accordionTriggerClass}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">!</span>
                      </div>
                      <span className="font-semibold text-foreground">Prerequisites</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-4">
                    <div className="pl-11 space-y-2">
                      {prerequisites.content.map((block, idx) => renderContent(block, idx))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )}

              {/* Setup Steps */}
              {setupSteps.map((section, index) => (
                <AccordionItem key={section.title} value={`step-${index}`} className="border-border">
                  <AccordionTrigger className={accordionTriggerClass}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary-foreground">
                          {index + 1}
                        </span>
                      </div>
                      <span className="font-semibold text-foreground text-left">{section.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-4">
                    <div className="pl-11 space-y-2">
                      {section.content.map((block, idx) => renderContent(block, idx))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}

              {/* Other Sections */}
              {otherSections.map((section, index) => (
                <AccordionItem key={section.title} value={`other-${index}`} className="border-border">
                  <AccordionTrigger className={accordionTriggerClass}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-secondary flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="font-semibold text-foreground text-left">{section.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-4">
                    <div className="pl-11 space-y-2">
                      {section.content.map((block, idx) => renderContent(block, idx))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}

              {/* Integration Features */}
              {integrationFeatures && integrationFeatures.content.length > 0 && (
                <AccordionItem value="features" className="border-border">
                  <AccordionTrigger className={accordionTriggerClass}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-green-500/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-green-600">✓</span>
                      </div>
                      <span className="font-semibold text-foreground">Integration Features</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-4">
                    <div className="pl-11 space-y-2">
                      {integrationFeatures.content.map((block, idx) => renderContent(block, idx))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )}

              {/* Security & Privacy */}
              {securityPrivacy && securityPrivacy.content.length > 0 && (
                <AccordionItem value="security" className="border-border">
                  <AccordionTrigger className={accordionTriggerClass}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-blue-500/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-600">🔒</span>
                      </div>
                      <span className="font-semibold text-foreground">Security & Privacy</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-4">
                    <div className="pl-11 space-y-2">
                      {securityPrivacy.content.map((block, idx) => renderContent(block, idx))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )}

              {/* Troubleshooting */}
              {troubleshooting && troubleshooting.content.length > 0 && (
                <AccordionItem value="troubleshooting" className="border-border">
                  <AccordionTrigger className={accordionTriggerClass}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-amber-500/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-amber-600">?</span>
                      </div>
                      <span className="font-semibold text-foreground">Troubleshooting</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-4">
                    <div className="pl-11 space-y-2">
                      {troubleshooting.content.map((block, idx) => renderContent(block, idx))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
