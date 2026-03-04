"use client"

import { motion } from "framer-motion"
import { Target, Puzzle, Zap, Users, Rocket, CheckCircle2 } from "lucide-react"
import Image from "next/image"
import { BRAND } from "@/lib/asset-paths"

const goals = [
  {
    icon: Target,
    title: "Revenue",
    target: "€500 → €15,000 MRR",
    metric: "30x",
  },
  {
    icon: Puzzle,
    title: "Integrations",
    target: "30 → 60",
    metric: "2x",
  },
  {
    icon: Zap,
    title: "Channels",
    target: "Live Chat, Phone, Instagram DM",
    metric: "3 new",
  },
  {
    icon: Users,
    title: "Team",
    target: "3 → 5 people",
    metric: "+67%",
  },
  {
    icon: Rocket,
    title: "Fundraising",
    target: "Close 1M DKK bridge",
    metric: "Feb",
  },
]

export function Q1SummarySlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background relative">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Q1 Summary
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            The <span className="text-primary">goals</span>
          </motion.h2>
        </div>

        {/* Goals Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-4">
            {goals.map((goal, i) => (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="p-5 bg-card border border-border rounded-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                    <goal.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{goal.title}</h3>
                        <p className="text-sm text-muted-foreground">{goal.target}</p>
                      </div>
                      <div className="text-2xl font-serif font-medium text-primary shrink-0">
                        {goal.metric}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 p-4 bg-primary/5 border border-primary/20 rounded-sm">
            <Image
              src={BRAND.logo}
              alt="Wilmo"
              width={32}
              height={32}
              className="w-8 h-8"
            />
            <p className="text-lg font-serif text-foreground">
              Let&apos;s make Q1 <span className="text-primary">count</span>.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
