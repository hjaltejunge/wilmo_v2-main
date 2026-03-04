"use client"

import { motion } from "framer-motion"
import { User, Monitor } from "lucide-react"

const staffCosts = [
  { name: "Maria", role: "kundeservice", cost: 31429 },
  { name: "Sofie", role: "kundeservice", cost: 31429 },
  { name: "Emma", role: "kundeservice, halvtid", cost: 15714 },
  { name: "Ida", role: "kundeservice + retur", cost: 31429 },
  { name: "Katrine", role: "50% kundeservice", cost: 20000 },
]

const softwareCost = 32000

const totalStaffCost = staffCosts.reduce((sum, p) => sum + p.cost, 0)
const totalCost = totalStaffCost + softwareCost
const staffPercentage = Math.round((totalStaffCost / totalCost) * 100)
const softwarePercentage = 100 - staffPercentage

function createPieChartPath(
  percentage: number,
  startAngle: number,
  radius: number,
  centerX: number,
  centerY: number
): string {
  const angle = (percentage / 100) * 360
  const endAngle = startAngle + angle

  const startAngleRad = ((startAngle - 90) * Math.PI) / 180
  const endAngleRad = ((endAngle - 90) * Math.PI) / 180

  const x1 = Math.round((centerX + radius * Math.cos(startAngleRad)) * 100) / 100
  const y1 = Math.round((centerY + radius * Math.sin(startAngleRad)) * 100) / 100
  const x2 = Math.round((centerX + radius * Math.cos(endAngleRad)) * 100) / 100
  const y2 = Math.round((centerY + radius * Math.sin(endAngleRad)) * 100) / 100

  const largeArcFlag = angle > 180 ? 1 : 0

  return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`
}

export function ConfCostsSlide() {
  const radius = 140
  const centerX = 175
  const centerY = 175
  const size = 350

  // Software on left (starts at top, goes left/counterclockwise visually = clockwise in SVG from 270deg)
  // Salaries on right (the larger portion)
  const softwarePath = createPieChartPath(softwarePercentage, 0, radius, centerX, centerY)
  const staffPath = createPieChartPath(staffPercentage, (softwarePercentage / 100) * 360, radius, centerX, centerY)

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-destructive uppercase tracking-wider"
          >
            Månedlige omkostninger
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Hvad <span className="text-destructive">kostede</span> deres support?
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Cost List */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="order-2 lg:order-1"
          >
            <div className="border border-destructive/20 rounded-sm overflow-hidden bg-card">
              <div className="divide-y divide-border">
                {staffCosts.map((person, i) => (
                  <motion.div
                    key={person.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="flex items-center justify-between px-4 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full bg-destructive/10 flex items-center justify-center">
                        <User className="w-3.5 h-3.5 text-destructive" />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-foreground">{person.name}</span>
                        <span className="text-xs text-muted-foreground ml-1.5">({person.role})</span>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-destructive tabular-nums">
                      {person.cost.toLocaleString("da-DK")} kr.
                    </span>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.55 }}
                  className="flex items-center justify-between px-4 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-muted-foreground/20 flex items-center justify-center">
                      <Monitor className="w-3.5 h-3.5 text-muted-foreground" />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-foreground">Software</span>
                      <span className="text-xs text-muted-foreground ml-1.5">(diverse systemer)</span>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-muted-foreground tabular-nums">
                    {softwareCost.toLocaleString("da-DK")} kr.
                  </span>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="flex items-center justify-between px-4 py-3 bg-destructive/10 border-t border-destructive/20"
              >
                <span className="text-sm font-semibold text-foreground">Total pr. måned</span>
                <span className="text-lg font-bold text-destructive tabular-nums">
                  {totalCost.toLocaleString("da-DK")} kr.
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.65 }}
              className="mt-3 text-center"
            >
              <span className="text-muted-foreground">= </span>
              <span className="text-xl font-serif font-medium text-destructive">
                {(totalCost * 12 / 1000000).toFixed(1)}M kr.
              </span>
              <span className="text-muted-foreground"> / år</span>
            </motion.div>
          </motion.div>

          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center order-1 lg:order-2"
          >
            <div className="relative">
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
                {/* Staff segment */}
                <path
                  d={staffPath}
                  fill="oklch(0.45 0.18 25)"
                  stroke="var(--background)"
                  strokeWidth="3"
                />
                {/* Software segment */}
                <path
                  d={softwarePath}
                  fill="oklch(0.65 0.03 250)"
                  stroke="var(--background)"
                  strokeWidth="3"
                />
              </svg>

              {/* Legend */}
              <div className="mt-8 flex justify-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "oklch(0.65 0.03 250)" }} />
                  <div className="text-sm">
                    <span className="font-medium text-foreground">Software</span>
                    <span className="text-muted-foreground ml-1">({softwarePercentage}%)</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "oklch(0.45 0.18 25)" }} />
                  <div className="text-sm">
                    <span className="font-medium text-foreground">Løn</span>
                    <span className="text-muted-foreground ml-1">({staffPercentage}%)</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
