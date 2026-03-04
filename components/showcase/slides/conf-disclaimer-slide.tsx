"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MessageSquare, Eye, EyeOff, ThumbsUp, UserRound, Calendar } from "lucide-react"
import { cn } from "@/lib/utils"

const emailContent = {
  body: `Hej Anette

Tak for din mail.

Hvor ærgerligt at fuglefoder ophænget er kommet frem i stykker.

For at vi kan behandle det som en reklamation, skal du oprette en sag her: returns.reversio.io/viamaja-dk

Brug ordrenummer VDK518301 og vedhæft billeder af den defekte vare samt emballagen.`,
  disclaimer: "Hvis du ønsker at skrive med en af vores kundeservicemedarbejdere, så besvar denne mail med: Speak with human - efterfulgt af din mail.",
  closing: `De bedste hilsner
Viamaja kundeservice`,
}

const data = {
  withDisclaimer: {
    total: 1833,
    dateRange: "21. jan – 4. feb",
    days: 14,
    wantHuman: { count: 110, percentage: 6 },
    thankYou: { count: 198, percentage: 11 },
  },
  withoutDisclaimer: {
    total: 2148,
    dateRange: "4. feb – 18. feb",
    days: 14,
    wantHuman: { count: 20, percentage: 1 },
    thankYou: { count: 580, percentage: 27 },
  },
}

export function ConfDisclaimerSlide() {
  const [showDisclaimer, setShowDisclaimer] = useState(true)

  const currentData = showDisclaimer ? data.withDisclaimer : data.withoutDisclaimer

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
            Eksperiment
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground"
          >
            Hvad vi <span className="text-primary">fjernede</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Email Preview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {/* Toggle Button */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Email eksempel</span>
              <button
                onClick={() => setShowDisclaimer(!showDisclaimer)}
                className={cn(
                  "inline-flex items-center gap-2 px-3 py-1.5 rounded-sm text-sm font-medium transition-colors",
                  showDisclaimer
                    ? "bg-destructive/10 text-destructive border border-destructive/30"
                    : "bg-primary/10 text-primary border border-primary/30"
                )}
              >
                {showDisclaimer ? (
                  <>
                    <Eye className="w-4 h-4" />
                    Disclaimer synlig
                  </>
                ) : (
                  <>
                    <EyeOff className="w-4 h-4" />
                    Disclaimer skjult
                  </>
                )}
              </button>
            </div>

            {/* Email Card */}
            <div className="bg-card border border-border rounded-sm overflow-hidden">
              {/* Email Header */}
              <div className="px-4 py-3 border-b border-border bg-muted/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Viamaja kundeservice</p>
                    <p className="text-xs text-muted-foreground">support@viamaja.dk</p>
                  </div>
                </div>
              </div>

              {/* Email Body */}
              <div className="p-4 text-sm text-foreground leading-relaxed space-y-3">
                <div className="whitespace-pre-line">{emailContent.body}</div>
                
                {/* Disclaimer - animated */}
                <AnimatePresence>
                  {showDisclaimer && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="text-foreground">
                        {emailContent.disclaimer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="whitespace-pre-line">{emailContent.closing}</div>
              </div>

              {/* AI Footer */}
              <div className="px-4 py-3 border-t border-border">
                <p className="text-xs text-center text-primary">
                  This response was created and delivered with help from Wilmo AI
                </p>
              </div>
            </div>
          </motion.div>

          {/* Data Comparison */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{currentData.dateRange}</span>
                <span className="text-xs text-muted-foreground">({currentData.days} dage)</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {currentData.total.toLocaleString("da-DK")} tickets
              </span>
            </div>

            {/* "Want to speak with human" metric */}
            <div className="p-4 bg-card border border-border rounded-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-sm bg-destructive/10 flex items-center justify-center">
                  <UserRound className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Vil tale med et menneske</p>
                  <p className="text-xs text-muted-foreground">Kunder der bad om menneskelig support</p>
                </div>
              </div>

              {/* Comparison bars */}
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={cn(
                      "font-medium",
                      showDisclaimer ? "text-destructive" : "text-muted-foreground"
                    )}>
                      Med disclaimer <span className="font-normal text-muted-foreground">(21. jan – 4. feb)</span>
                    </span>
                    <span className="text-muted-foreground">
                      {data.withDisclaimer.wantHuman.count} ({data.withDisclaimer.wantHuman.percentage}%)
                    </span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.withDisclaimer.wantHuman.percentage * 3}%` }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        showDisclaimer ? "bg-destructive" : "bg-destructive/40"
                      )}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={cn(
                      "font-medium",
                      !showDisclaimer ? "text-primary" : "text-muted-foreground"
                    )}>
                      Uden disclaimer <span className="font-normal text-muted-foreground">(4. feb – 18. feb)</span>
                    </span>
                    <span className="text-muted-foreground">
                      {data.withoutDisclaimer.wantHuman.count} ({data.withoutDisclaimer.wantHuman.percentage}%)
                    </span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.withoutDisclaimer.wantHuman.percentage * 3}%` }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        !showDisclaimer ? "bg-primary" : "bg-primary/40"
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Delta */}
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-primary font-medium">
                  ↓ {Math.round(((data.withDisclaimer.wantHuman.percentage - data.withoutDisclaimer.wantHuman.percentage) / data.withDisclaimer.wantHuman.percentage) * 100)}% færre bad om menneske
                </p>
              </div>
            </div>

            {/* "Thank you" metric */}
            <div className="p-4 bg-card border border-border rounded-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                  <ThumbsUp className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Sagde tak</p>
                  <p className="text-xs text-muted-foreground">Kunder der skrev tak efter svar</p>
                </div>
              </div>

              {/* Comparison bars */}
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={cn(
                      "font-medium",
                      showDisclaimer ? "text-destructive" : "text-muted-foreground"
                    )}>
                      Med disclaimer <span className="font-normal text-muted-foreground">(21. jan – 4. feb)</span>
                    </span>
                    <span className="text-muted-foreground">
                      {data.withDisclaimer.thankYou.count} ({data.withDisclaimer.thankYou.percentage}%)
                    </span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.withDisclaimer.thankYou.percentage * 2}%` }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        showDisclaimer ? "bg-destructive" : "bg-destructive/40"
                      )}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className={cn(
                      "font-medium",
                      !showDisclaimer ? "text-primary" : "text-muted-foreground"
                    )}>
                      Uden disclaimer <span className="font-normal text-muted-foreground">(4. feb – 18. feb)</span>
                    </span>
                    <span className="text-muted-foreground">
                      {data.withoutDisclaimer.thankYou.count} ({data.withoutDisclaimer.thankYou.percentage}%)
                    </span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${data.withoutDisclaimer.thankYou.percentage * 2}%` }}
                      transition={{ duration: 0.5 }}
                      className={cn(
                        "h-full rounded-full",
                        !showDisclaimer ? "bg-primary" : "bg-primary/40"
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Delta */}
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-primary font-medium">
                  ↑ {Math.round(((data.withoutDisclaimer.thankYou.percentage - data.withDisclaimer.thankYou.percentage) / data.withDisclaimer.thankYou.percentage) * 100)}% flere sagde tak
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
