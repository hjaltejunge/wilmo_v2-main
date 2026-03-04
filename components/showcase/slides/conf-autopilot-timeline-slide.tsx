"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, TrendingUp, CheckCircle, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

type TimelineDate = "dec-18" | "dec-27" | "dec-31" | "jan-2" | "jan-12" | "jan-13"

interface CategoryData {
  name: string
  percentage: number
  aiAssistedRate: Record<TimelineDate, number>
  autopilotEnabledAt: TimelineDate | null
}

const timeline: { id: TimelineDate; date: string; label: string; autopilotTotal: string }[] = [
  { id: "dec-18", date: "18. dec", label: "Migration", autopilotTotal: "0%" },
  { id: "dec-27", date: "27. dec", label: "Cancel Order", autopilotTotal: "4%" },
  { id: "dec-31", date: "31. dec", label: "Damaged", autopilotTotal: "8%" },
  { id: "jan-2", date: "2. jan", label: "Returns", autopilotTotal: "41%" },
  { id: "jan-12", date: "12. jan", label: "Shipping", autopilotTotal: "67%" },
  { id: "jan-13", date: "13. jan", label: "Pre-Sales", autopilotTotal: "78%" },
]

const categories: CategoryData[] = [
  {
    name: "Cancel Order",
    percentage: 3,
    autopilotEnabledAt: "dec-27",
    aiAssistedRate: {
      "dec-18": 89,
      "dec-27": 96,
      "dec-31": 97,
      "jan-2": 98,
      "jan-12": 98,
      "jan-13": 99,
    },
  },
  {
    name: "Damaged in Transit",
    percentage: 4,
    autopilotEnabledAt: "dec-31",
    aiAssistedRate: {
      "dec-18": 82,
      "dec-27": 91,
      "dec-31": 96,
      "jan-2": 97,
      "jan-12": 98,
      "jan-13": 98,
    },
  },
  {
    name: "Product Defect",
    percentage: 17,
    autopilotEnabledAt: "jan-2",
    aiAssistedRate: {
      "dec-18": 78,
      "dec-27": 88,
      "dec-31": 93,
      "jan-2": 96,
      "jan-12": 97,
      "jan-13": 98,
    },
  },
  {
    name: "Return Requests",
    percentage: 19,
    autopilotEnabledAt: "jan-2",
    aiAssistedRate: {
      "dec-18": 75,
      "dec-27": 86,
      "dec-31": 92,
      "jan-2": 95,
      "jan-12": 97,
      "jan-13": 98,
    },
  },
  {
    name: "Shipping",
    percentage: 24,
    autopilotEnabledAt: "jan-12",
    aiAssistedRate: {
      "dec-18": 68,
      "dec-27": 79,
      "dec-31": 86,
      "jan-2": 91,
      "jan-12": 96,
      "jan-13": 97,
    },
  },
  {
    name: "Pre-Sales",
    percentage: 8,
    autopilotEnabledAt: "jan-13",
    aiAssistedRate: {
      "dec-18": 71,
      "dec-27": 82,
      "dec-31": 88,
      "jan-2": 92,
      "jan-12": 94,
      "jan-13": 96,
    },
  },
  {
    name: "In Stock Questions",
    percentage: 6,
    autopilotEnabledAt: "jan-13",
    aiAssistedRate: {
      "dec-18": 74,
      "dec-27": 84,
      "dec-31": 89,
      "jan-2": 93,
      "jan-12": 95,
      "jan-13": 97,
    },
  },
  {
    name: "Order Edits",
    percentage: 11,
    autopilotEnabledAt: null,
    aiAssistedRate: {
      "dec-18": 45,
      "dec-27": 58,
      "dec-31": 67,
      "jan-2": 74,
      "jan-12": 81,
      "jan-13": 86,
    },
  },
]

export function ConfAutopilotTimelineSlide() {
  const [selectedDate, setSelectedDate] = useState<TimelineDate>("jan-13")

  const currentTimeline = timeline.find(t => t.id === selectedDate)
  const timelineIndex = timeline.findIndex(t => t.id === selectedDate)

  return (
    <section className="min-h-screen flex flex-col justify-center py-16 lg:py-20 bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Data-drevet adoption
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground"
          >
            Autopilot når AI er <span className="text-primary">klar</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            Kategori tilføjes først til Autopilot når AI-assisted rate er over 95%
          </motion.p>
        </div>

        {/* Timeline Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-1 p-1 bg-card border border-border rounded-sm">
            {timeline.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setSelectedDate(item.id)}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-sm transition-all",
                  selectedDate === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <span className="block">{item.date}</span>
                {index > 0 && (
                  <span className={cn(
                    "text-xs",
                    selectedDate === item.id ? "text-primary-foreground/80" : "text-muted-foreground/60"
                  )}>
                    {item.autopilotTotal}
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Current Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="mb-6 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-sm bg-primary/10">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total på Autopilot</p>
              <p className="text-2xl font-serif font-medium text-primary">{currentTimeline?.autopilotTotal}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{currentTimeline?.label}</span>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-card border border-border rounded-sm overflow-hidden"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Kategori
                </th>
                <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  % af tickets
                </th>
                <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  AI-Assisted Rate
                </th>
                <th className="text-center px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="wait">
                {categories.map((category, index) => {
                  const aiRate = category.aiAssistedRate[selectedDate]
                  const isOnAutopilot = category.autopilotEnabledAt && 
                    timeline.findIndex(t => t.id === category.autopilotEnabledAt) <= timelineIndex
                  const justEnabled = category.autopilotEnabledAt === selectedDate

                  return (
                    <motion.tr
                      key={category.name}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.03 }}
                      className={cn(
                        "border-b border-border last:border-0",
                        justEnabled && "bg-primary/5"
                      )}
                    >
                      <td className="px-4 py-3">
                        <span className="text-sm font-medium text-foreground">{category.name}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-sm text-muted-foreground">{category.percentage}%</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              key={`${category.name}-${selectedDate}`}
                              initial={{ width: 0 }}
                              animate={{ width: `${aiRate}%` }}
                              transition={{ duration: 0.5, delay: index * 0.03 }}
                              className={cn(
                                "h-full rounded-full",
                                aiRate >= 95 ? "bg-primary" : aiRate >= 85 ? "bg-yellow-500" : "bg-muted-foreground"
                              )}
                            />
                          </div>
                          <span className={cn(
                            "text-sm font-medium tabular-nums w-12 text-right",
                            aiRate >= 95 ? "text-primary" : "text-muted-foreground"
                          )}>
                            {aiRate}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center">
                        {isOnAutopilot ? (
                          <span className={cn(
                            "inline-flex items-center gap-1.5 px-2 py-1 rounded-sm text-xs font-medium",
                            justEnabled 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-primary/10 text-primary"
                          )}>
                            <Bot className="w-3 h-3" />
                            {justEnabled ? "Tilføjet nu!" : "Autopilot"}
                          </span>
                        ) : aiRate >= 95 ? (
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-sm text-xs font-medium bg-yellow-500/10 text-yellow-600">
                            <CheckCircle className="w-3 h-3" />
                            Klar
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">
                            Draft Mode
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-4 flex items-center justify-center gap-6 text-xs text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span>≥95% = Klar til Autopilot</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span>85-94% = Næsten klar</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-muted-foreground" />
            <span>&lt;85% = Træner stadig</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
