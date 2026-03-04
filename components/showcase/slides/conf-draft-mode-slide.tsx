"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShieldAlert, CheckCircle, XCircle, Bot, Edit3 } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

const SHOPIFY_LOGO = "/assets/integrations/shopify-icon-logo.webp"

const originalDraft = `Hej!

Jeg har annulleret din ordre #45678 som ønsket.

Refusionen på 449 kr. vil blive tilbageført til din konto inden for 3-5 hverdage.

God dag!`

function levenshteinDistance(str1: string, str2: string): number {
  const m = str1.length
  const n = str2.length
  const dp: number[][] = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0))

  for (let i = 0; i <= m; i++) dp[i][0] = i
  for (let j = 0; j <= n; j++) dp[0][j] = j

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1]
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
      }
    }
  }
  return dp[m][n]
}

function calculateEditPercentage(original: string, edited: string): number {
  const distance = levenshteinDistance(original, edited)
  const maxLength = Math.max(original.length, edited.length)
  if (maxLength === 0) return 0
  return (distance / maxLength) * 100
}

export function ConfDraftModeSlide() {
  const [draftContent, setDraftContent] = useState(originalDraft)
  const [actionApproved, setActionApproved] = useState<boolean | null>(null)
  const [draftSent, setDraftSent] = useState(false)

  const editPercentage = useMemo(() => {
    return calculateEditPercentage(originalDraft, draftContent)
  }, [draftContent])

  const resolutionType = useMemo(() => {
    if (actionApproved === false || editPercentage > 20) {
      return "manual"
    }
    return "ai-assisted"
  }, [actionApproved, editPercentage])

  const handleReset = () => {
    setDraftContent(originalDraft)
    setActionApproved(null)
    setDraftSent(false)
  }

  return (
    <section className="min-h-screen flex flex-col justify-center py-16 lg:py-24 bg-muted/30">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Sikkerhed
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground"
          >
            <span className="text-primary">Draft Mode</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-lg text-muted-foreground"
          >
            AI laver udkast — du godkender
          </motion.p>
        </div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="rounded-sm border border-border bg-card shadow-xl overflow-hidden"
        >
          {/* Browser Chrome */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-3 py-1 rounded-sm bg-card text-xs text-muted-foreground font-mono border border-border">
                app.wilmo.ai
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {/* Customer Message */}
            <div className="flex w-full justify-start">
              <div className="flex min-w-0 max-w-[85%] flex-col items-start gap-1">
                <span className="ml-1 text-[11px] font-medium text-muted-foreground">
                  Kunde skrev for 2m siden
                </span>
                <div className="relative overflow-hidden rounded-sm px-4 py-3 shadow-sm bg-card border border-border">
                  <p className="text-sm text-foreground">
                    Hej, jeg vil gerne annullere min ordre #45678. Jeg fortrød købet.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Card */}
            <div className="flex w-full justify-end">
              <div className="max-w-[85%] rounded-sm border border-border bg-card overflow-hidden">
                <div className="px-4 py-3 flex items-center justify-between border-b border-border">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center rounded-sm bg-white w-6 h-6 overflow-hidden">
                      <Image src={SHOPIFY_LOGO} alt="Shopify" width={20} height={20} className="object-contain" />
                    </div>
                    <span className="text-sm font-medium text-foreground">Annuller ordre #45678</span>
                  </div>
                  {actionApproved === null && (
                    <div className="flex items-center gap-1.5 text-primary">
                      <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      <span className="text-xs font-medium">Afventer</span>
                    </div>
                  )}
                  {actionApproved === true && (
                    <div className="flex items-center gap-1.5 text-primary">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-xs font-medium">Godkendt</span>
                    </div>
                  )}
                  {actionApproved === false && (
                    <div className="flex items-center gap-1.5 text-destructive">
                      <XCircle className="w-4 h-4" />
                      <span className="text-xs font-medium">Afvist</span>
                    </div>
                  )}
                </div>
                <div className="px-4 py-3 text-xs text-muted-foreground">
                  Refusion: 449 kr. • Kort ****1234
                </div>
                {actionApproved === null && (
                  <div className="px-4 py-3 border-t border-border bg-secondary/30 flex items-center justify-end gap-2">
                    <button
                      onClick={() => setActionApproved(false)}
                      className="px-3 py-1.5 text-xs font-medium text-foreground bg-card border border-border rounded-sm hover:bg-secondary transition-colors"
                    >
                      Afvis
                    </button>
                    <button
                      onClick={() => setActionApproved(true)}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-sm hover:bg-primary/90 transition-colors"
                    >
                      Godkend
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Draft Reply */}
            <div className="flex w-full justify-end">
              <div className="w-full max-w-[85%]">
                <div className="flex flex-col gap-1">
                  <span className="mr-1 text-[11px] font-medium text-muted-foreground text-right">
                    Draft reply
                  </span>
                  <div className="rounded-sm border border-border bg-card shadow-sm overflow-hidden">
                    <div className="p-3">
                      <textarea
                        value={draftContent}
                        onChange={(e) => setDraftContent(e.target.value)}
                        disabled={draftSent}
                        className={cn(
                          "w-full min-h-[120px] text-sm text-foreground resize-none border-0 focus:outline-none focus:ring-0 bg-transparent",
                          draftSent && "opacity-60"
                        )}
                      />
                    </div>
                    <div className="px-3 py-2 border-t border-border flex items-center justify-between">
                      {editPercentage > 0 && (
                        <span className={cn(
                          "text-xs",
                          editPercentage > 20 ? "text-destructive" : "text-muted-foreground"
                        )}>
                          {editPercentage.toFixed(0)}% ændret
                        </span>
                      )}
                      {editPercentage === 0 && <span />}
                      <button
                        onClick={() => setDraftSent(true)}
                        disabled={draftSent}
                        className={cn(
                          "px-3 py-1.5 text-xs font-medium text-white bg-primary rounded-sm transition-colors",
                          draftSent ? "opacity-50 cursor-not-allowed" : "hover:bg-primary/90"
                        )}
                      >
                        {draftSent ? "Sendt ✓" : "Send besked"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section: Resolution Type + Reset */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 flex items-center justify-between"
        >
          {/* Resolution Type */}
          <AnimatePresence mode="wait">
            <motion.div
              key={resolutionType}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-sm border-2",
                resolutionType === "ai-assisted"
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "bg-destructive/10 border-destructive/30 text-destructive"
              )}
            >
              {resolutionType === "ai-assisted" ? (
                <>
                  <Bot className="w-4 h-4" />
                  <span className="text-sm font-medium">AI Assisteret</span>
                </>
              ) : (
                <>
                  <Edit3 className="w-4 h-4" />
                  <span className="text-sm font-medium">Manuel</span>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4">
            {/* Warning */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldAlert className="w-4 h-4 text-destructive" />
              <span>Afvis handling eller ændr &gt;20% = Manuel</span>
            </div>

            {/* Reset */}
            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-medium text-muted-foreground bg-card border border-border rounded-sm hover:bg-secondary transition-colors"
            >
              Nulstil
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
