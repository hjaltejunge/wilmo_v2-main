"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { TicketExampleDialog } from "./ticket-example-dialog"
import { conversationExamples } from "@/components/case/conversation-examples"

const MONTHLY_TICKETS = 6100

const ticketData = [
  { category: "Shipping", percentage: 24 },
  { category: "Return Requests", percentage: 19 },
  { category: "Product Defect", percentage: 17 },
  { category: "Order Edits", percentage: 11 },
  { category: "Pre-Sales", percentage: 8 },
  { category: "In Stock Questions", percentage: 6 },
  { category: "Cancel Order", percentage: 3 },
]

const getRedColorByPercentage = (percentage: number, maxPercentage: number) => {
  const ratio = percentage / maxPercentage
  const lightness = 0.55 - ratio * 0.2
  const chroma = 0.15 + ratio * 0.05
  return `oklch(${lightness} ${chroma} 25)`
}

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

export function ConfTicketsProblemSlide() {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleCategoryClick = (category: string) => {
    if (conversationExamples[category]) {
      setSelectedCategory(category)
      setDialogOpen(true)
    }
  }

  const radius = 180
  const centerX = 225
  const centerY = 225
  const size = 450

  const totalPercentage = ticketData.reduce((sum, item) => sum + item.percentage, 0)
  const remainingPercentage = Math.max(0, 100 - totalPercentage)

  const sortedData = [...ticketData].sort((a, b) => b.percentage - a.percentage)
  const maxPercentage = sortedData[0]?.percentage || 1

  const allData = [
    ...sortedData,
    ...(remainingPercentage > 0
      ? [{ category: "Other", percentage: remainingPercentage }]
      : []),
  ]

  let currentAngle = 0
  const segments = allData.map((item, i) => {
    const path = createPieChartPath(item.percentage, currentAngle, radius, centerX, centerY)
    currentAngle += (item.percentage / 100) * 360
    const ticketCount = Math.round((item.percentage / 100) * MONTHLY_TICKETS)
    return {
      ...item,
      path,
      isOther: i >= sortedData.length,
      color: i < sortedData.length ? getRedColorByPercentage(item.percentage, maxPercentage) : "oklch(0.6 0.01 250 / 0.3)",
      ticketCount,
    }
  })

  const hoveredData = segments.find((s) => s.category === hoveredSegment)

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
            {MONTHLY_TICKETS.toLocaleString("da-DK")} tickets / måned
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Hvad <span className="text-destructive">druknede</span> de i?
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center max-w-5xl mx-auto"
        >
          {/* Legend */}
          <div className="order-2 md:order-1">
            <div className="space-y-2 border border-destructive/20 rounded-sm p-4 bg-destructive/5">
              {segments
                .filter((s) => !s.isOther)
                .map((segment, i) => {
                  const hasConversation = !!conversationExamples[segment.category]
                  return (
                    <motion.div
                      key={segment.category}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      onClick={() => hasConversation && handleCategoryClick(segment.category)}
                      className={cn(
                        "flex items-center justify-between gap-4 transition-colors rounded-sm p-2 -m-2",
                        hasConversation && "cursor-pointer hover:bg-destructive/10"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-sm shrink-0"
                          style={{ backgroundColor: segment.color }}
                        />
                        <span className="text-sm text-foreground">{segment.category}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground tabular-nums">
                          ~{segment.ticketCount.toLocaleString("da-DK")}
                        </span>
                        <span className="text-sm font-semibold text-destructive tabular-nums w-10 text-right">
                          {segment.percentage}%
                        </span>
                      </div>
                    </motion.div>
                  )
                })}
            </div>

            {/* Other */}
            {segments.some((s) => s.isOther) && (
              <div className="mt-4">
                <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                  Andet
                </div>
                {segments
                  .filter((s) => s.isOther)
                  .map((segment) => (
                    <div
                      key={segment.category}
                      className="flex items-center justify-between gap-4 p-3 border border-dashed border-border rounded-sm bg-secondary/30"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-sm shrink-0 bg-muted-foreground/40" />
                        <span className="text-sm text-muted-foreground">{segment.category}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground tabular-nums">
                          ~{segment.ticketCount.toLocaleString("da-DK")}
                        </span>
                        <span className="text-sm font-semibold text-muted-foreground tabular-nums w-10 text-right">
                          {segment.percentage}%
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex justify-center md:justify-end order-1 md:order-2"
          >
            <div 
              className="relative w-full max-w-[300px] sm:max-w-[350px] aspect-square"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setMousePosition({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                })
              }}
            >
              <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
                {segments.map((segment) => {
                  const hasConversation = !!conversationExamples[segment.category]
                  return (
                    <path
                      key={segment.category}
                      d={segment.path}
                      style={{ fill: segment.color }}
                      stroke="var(--background)"
                      strokeWidth="3"
                      className={cn(
                        "transition-opacity",
                        hasConversation && "cursor-pointer hover:opacity-80"
                      )}
                      onMouseEnter={() => setHoveredSegment(segment.category)}
                      onMouseLeave={() => setHoveredSegment(null)}
                      onClick={() => hasConversation && handleCategoryClick(segment.category)}
                    />
                  )
                })}
              </svg>

              {/* Tooltip */}
              {hoveredSegment && hoveredData && (
                <div
                  className="absolute pointer-events-none z-10 bg-card border border-border rounded-sm px-3 py-2 shadow-lg"
                  style={{
                    left: `${mousePosition.x + 10}px`,
                    top: `${mousePosition.y - 10}px`,
                    transform: "translateY(-100%)",
                  }}
                >
                  <p className="text-sm font-semibold text-foreground">{hoveredData.category}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {hoveredData.percentage}% · ~{hoveredData.ticketCount.toLocaleString("da-DK")} tickets/md
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <TicketExampleDialog
        category={selectedCategory}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </section>
  )
}
