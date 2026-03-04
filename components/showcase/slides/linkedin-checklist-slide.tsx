"use client"

import { motion } from "framer-motion"
import { ClipboardCheck, CheckCircle2, Circle } from "lucide-react"

const prePostChecklist = [
  { text: "Clear separations between sentences (one line break each)", required: true },
  { text: "Can you delete a sentence without losing the message? If yes, delete.", required: true },
  { text: "Do you have a selfie?", required: true },
  { text: "Have you tagged someone relevant?", required: true },
  { text: "Have you added 3 hashtags?", required: false },
  { text: "Are you posting between 9 AM and 11 AM?", required: false },
]

const postPostChecklist = [
  { time: "30 min after", action: "Respond to all comments" },
  { time: "3 hours after", action: "Respond to all comments" },
  { time: "24 hours after", action: "Respond to all comments" },
]

export function LinkedInChecklistSlide() {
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
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0A66C2] uppercase tracking-wider"
          >
            <ClipboardCheck className="w-4 h-4" />
            The Checklist
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Before &amp; <span className="text-[#0A66C2]">after</span> posting
          </motion.h2>
        </div>

        {/* Checklists */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Pre-post */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-sm p-6"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#0A66C2]/10 flex items-center justify-center text-sm text-[#0A66C2]">1</span>
              Before posting
            </h3>
            <div className="space-y-4">
              {prePostChecklist.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex items-start gap-3"
                >
                  {item.required ? (
                    <CheckCircle2 className="w-5 h-5 text-[#0A66C2] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground/50 shrink-0 mt-0.5" />
                  )}
                  <span className={item.required ? "text-foreground" : "text-muted-foreground"}>
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Post-post */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-card border border-border rounded-sm p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#0A66C2]/10 flex items-center justify-center text-sm text-[#0A66C2]">2</span>
                After posting
              </h3>
              <div className="space-y-4">
                {postPostChecklist.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-4 p-3 bg-muted/30 rounded-sm"
                  >
                    <span className="text-sm font-medium text-[#0A66C2] shrink-0 w-24">{item.time}</span>
                    <span className="text-foreground">{item.action}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-[#0A66C2]/5 border border-[#0A66C2]/20 rounded-sm p-6">
              <h4 className="font-semibold text-foreground mb-3">Responding to comments:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-[#0A66C2]">•</span>
                  Response time: under 60 seconds to write
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0A66C2]">•</span>
                  Always both respond AND love their comment
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0A66C2]">•</span>
                  This triggers 2 notifications to them
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
