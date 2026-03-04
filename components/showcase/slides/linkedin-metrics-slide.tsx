"use client"

import { motion } from "framer-motion"
import { BarChart3, AlertCircle, CheckCircle, XCircle } from "lucide-react"

export function LinkedInMetricsSlide() {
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
            <BarChart3 className="w-4 h-4" />
            Measuring Success
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Key <span className="text-[#0A66C2]">metrics</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Use metrics to understand if you&apos;re doing good or bad.
            <span className="block mt-1 text-foreground font-medium">NOT to understand why.</span>
          </motion.p>
        </div>

        {/* Metrics Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Engagement Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-serif font-medium text-foreground">Engagement Rate</h3>
              <code className="text-sm bg-muted px-2 py-1 rounded">likes / connections</code>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-red-500/5 border border-red-500/20 rounded-sm">
                <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                <div>
                  <span className="text-sm font-medium text-red-500">&lt; 1%</span>
                  <span className="text-sm text-muted-foreground ml-2">Bad content, don&apos;t repeat</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-500/5 border border-yellow-500/20 rounded-sm">
                <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0" />
                <div>
                  <span className="text-sm font-medium text-yellow-600">= 1%</span>
                  <span className="text-sm text-muted-foreground ml-2">Okay, fine to post again</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-500/5 border border-green-500/20 rounded-sm">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                <div>
                  <span className="text-sm font-medium text-green-500">&gt; 1%</span>
                  <span className="text-sm text-muted-foreground ml-2">Good, keep doing it</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Member Rate */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-card border border-border rounded-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-serif font-medium text-foreground">Member Rate</h3>
              <code className="text-sm bg-muted px-2 py-1 rounded">reach / connections</code>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-red-500/5 border border-red-500/20 rounded-sm">
                <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                <div>
                  <span className="text-sm font-medium text-red-500">&lt; 100%</span>
                  <span className="text-sm text-muted-foreground ml-2">Bad, not even your network cares</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-500/5 border border-yellow-500/20 rounded-sm">
                <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0" />
                <div>
                  <span className="text-sm font-medium text-yellow-600">≈ 100%</span>
                  <span className="text-sm text-muted-foreground ml-2">Okay, only network finds it interesting</span>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-500/5 border border-green-500/20 rounded-sm">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                <div>
                  <span className="text-sm font-medium text-green-500">&gt; 100%</span>
                  <span className="text-sm text-muted-foreground ml-2">Good, LinkedIn is expanding reach</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Learning Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-10 p-6 bg-[#0A66C2]/5 border border-[#0A66C2]/20 rounded-sm max-w-4xl mx-auto"
        >
          <h4 className="font-semibold text-foreground mb-3">How to learn WHY people engage:</h4>
          <p className="text-sm text-muted-foreground mb-4">
            When someone says &quot;I love your LinkedIn content&quot;, always ask: <span className="text-foreground font-medium">&quot;Why do you like it?&quot;</span>
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "\"The short sentences make it easy to read\"",
              "\"You share ups and downs honestly\"",
              "\"You show progress and success\"",
              "\"You dream big and go for it\"",
            ].map((quote, i) => (
              <div key={i} className="text-sm text-muted-foreground italic">
                {quote}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
