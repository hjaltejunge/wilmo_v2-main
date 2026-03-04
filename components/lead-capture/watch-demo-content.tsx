"use client"

import { useMemo, useSyncExternalStore } from "react"
import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { LoomEmbed } from "@/components/ui/loom-embed"

interface LeadData {
  name: string
  email: string
  company: string
}

function getLeadDataSnapshot(): string | null {
  if (typeof window === "undefined") return null
  return localStorage.getItem("leadCaptureData")
}

function getServerSnapshot(): string | null {
  return null
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback)
  return () => window.removeEventListener("storage", callback)
}

export function WatchDemoContent() {
  const storedData = useSyncExternalStore(subscribe, getLeadDataSnapshot, getServerSnapshot)
  
  const leadData = useMemo<LeadData | null>(() => {
    if (!storedData) return null
    try {
      return JSON.parse(storedData)
    } catch {
      console.error("Failed to parse lead data")
      return null
    }
  }, [storedData])

  const firstName = leadData?.name?.split(" ")[0] || "there"

  return (
    <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm font-medium text-primary">You&apos;re in!</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground">
            Hey {firstName}, enjoy
            <br />
            <span className="text-primary">the demo</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Watch how our AI agents handle real customer conversations—from order inquiries to complex support issues.
          </p>
        </motion.div>

        {/* Video */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative rounded-sm overflow-hidden border border-border bg-card shadow-2xl shadow-primary/5"
        >
          <LoomEmbed
            videoUrl="https://www.loom.com/share/5fe016af17b7434e9cb9f62393a60891"
            title="Wilmo Product Demo"
          />
        </motion.div>

        {/* Key Points */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 grid sm:grid-cols-3 gap-6"
        >
          {[
            {
              title: "Instant responses",
              description: "AI handles queries in seconds, not hours",
            },
            {
              title: "Human-like tone",
              description: "Empathetic responses your customers love",
            },
            {
              title: "Full automation",
              description: "From inquiry to resolution, hands-free",
            },
          ].map((point, i) => (
            <div
              key={i}
              className="p-6 rounded-sm border border-border bg-card text-center"
            >
              <h3 className="font-semibold text-foreground">{point.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{point.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
