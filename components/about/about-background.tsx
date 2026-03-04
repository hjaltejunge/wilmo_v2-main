"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

export function AboutBackground() {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Our Background
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
              Before Wilmo, we built{" "}
              <span className="text-primary">Alvas.ai</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Giving us deep expertise in AI and automation.
            </p>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Our previous startup taught us the power of AI automation and gave us the foundation to build Wilmo. We&apos;re applying those lessons to transform customer support.
            </p>
            <div className="mt-8">
              <Link href="https://alvas.ai" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="gap-2">
                  Visit Alvas.ai
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="border border-border rounded-sm p-8 lg:p-10 bg-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-sm bg-secondary/50 flex items-center justify-center p-2">
                  <Image
                    src="/assets/team/alvas-ai.png"
                    alt="Alvas AI Logo"
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Alvas.ai</h3>
                  <p className="text-sm text-muted-foreground">AI Automation Platform</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Built and scaled an AI automation platform
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Learned the power of AI to transform business operations
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <p className="text-sm text-muted-foreground">
                    Identified customer support as the next frontier
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
