"use client"

import { motion } from "framer-motion"
import { useEffect, useState, useRef } from "react"
import { Target, TrendingUp } from "lucide-react"

const milestones = [
  { label: "Jan 1st", value: 500, percentage: 3.3 },
  { label: "Today", value: 1300, percentage: 8.7 },
  { label: "With Pipeline", value: 6600, percentage: 44 },
  { label: "Q1 Target", value: 15000, percentage: 100 },
]

export function Q1RevenueGoalSlide() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Revenue Goal
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Target: <span className="text-primary">€15,000 MRR</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            30x growth from where we started
          </motion.p>
        </div>

        {/* Progress visualization */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-8 bg-card border border-border rounded-sm"
          >
            {/* Main progress bar */}
            <div className="relative">
              <div className="h-8 bg-muted rounded-sm overflow-hidden">
                {/* Jan 1st segment */}
                <div
                  className="absolute left-0 h-full bg-muted-foreground/30 transition-all duration-1000"
                  style={{
                    width: isVisible ? `${(500 / 15000) * 100}%` : "0%",
                    transitionDelay: "0.5s",
                  }}
                />
                {/* Today segment */}
                <div
                  className="absolute left-0 h-full bg-primary/50 transition-all duration-1000"
                  style={{
                    width: isVisible ? `${(1300 / 15000) * 100}%` : "0%",
                    transitionDelay: "0.7s",
                  }}
                />
                {/* Pipeline segment */}
                <div
                  className="absolute left-0 h-full transition-all duration-1000"
                  style={{
                    width: isVisible ? `${(6600 / 15000) * 100}%` : "0%",
                    transitionDelay: "0.9s",
                    background: `repeating-linear-gradient(90deg, hsl(var(--primary)) 0px, hsl(var(--primary)) 4px, hsl(var(--primary) / 0.3) 4px, hsl(var(--primary) / 0.3) 8px)`,
                  }}
                />
              </div>
              
              {/* Target line */}
              <div className="absolute right-0 top-0 h-full w-0.5 bg-foreground" />
            </div>

            {/* Milestone markers */}
            <div className="mt-8 grid grid-cols-4 gap-4">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + 0.1 * i }}
                  className={`text-center ${i === 3 ? "text-foreground" : i === 2 ? "text-primary" : "text-muted-foreground"}`}
                >
                  <div className="text-2xl lg:text-3xl font-serif font-medium">
                    €{milestone.value.toLocaleString()}
                  </div>
                  <div className="text-sm mt-1">{milestone.label}</div>
                  <div className="text-xs mt-1 opacity-70">
                    {milestone.percentage}%
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Key insight cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="p-6 bg-card border border-border rounded-sm text-center"
            >
              <TrendingUp className="w-6 h-6 text-primary mx-auto mb-3" />
              <div className="text-3xl font-serif font-medium text-foreground">30x</div>
              <div className="text-sm text-muted-foreground mt-1">Growth target</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="p-6 bg-card border border-border rounded-sm text-center"
            >
              <Target className="w-6 h-6 text-primary mx-auto mb-3" />
              <div className="text-3xl font-serif font-medium text-foreground">44%</div>
              <div className="text-sm text-muted-foreground mt-1">Covered with pipeline</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="p-6 bg-primary/5 border border-primary/20 rounded-sm text-center"
            >
              <div className="text-3xl font-serif font-medium text-primary">€8,400</div>
              <div className="text-sm text-muted-foreground mt-1">Gap to close</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
