"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, Search, Package, XCircle, Mail, CheckCircle, Zap, Bot, Truck, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const wilmoSteps = [
  { icon: Bot, label: "Modtager besked fra kunden", time: 0 },
  { icon: Search, label: "Slår kunden op i Shopify", time: 5 },
  { icon: Package, label: "Slår ordren op i Smartpack", time: 10 },
  { icon: CheckCircle, label: "Verificerer at ordren ikke er sendt", time: 5 },
  { icon: XCircle, label: "Annullerer i Shopify", time: 15 },
  { icon: Mail, label: "Sender personligt svar til kunden", time: 55 },
]

const scenario2Steps = [
  { icon: Bot, label: "Modtager besked fra kunden", time: 0 },
  { icon: Search, label: "Slår kunden op i Shopify", time: 5 },
  { icon: Package, label: "Slår ordren op i Smartpack", time: 10 },
  { icon: CheckCircle, label: "Ser at ordren allerede er sendt", time: 5, highlight: true },
  { icon: Truck, label: "Slår tracking op i GLS", time: 10 },
  { icon: Mail, label: "Fortæller kunden hvor pakken er", time: 30 },
  { icon: HelpCircle, label: "Spørger om kunden vil returnere", time: 30 },
]

function formatTime(seconds: number): string {
  if (seconds === 0) return "0s"
  return `${seconds}s`
}

export function ConfWilmoTicketSlide() {
  const [activeScenario, setActiveScenario] = useState<1 | 2 | null>(null)

  const wilmoTotalTime = wilmoSteps.reduce((sum, s) => sum + s.time, 0)
  const scenario2TotalTime = scenario2Steps.reduce((sum, s) => sum + s.time, 0)

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Wilmo håndtering
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground"
          >
            Samme <span className="text-primary">ordre annullering</span>
          </motion.h2>
        </div>

        {/* Customer message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="max-w-2xl mx-auto mb-8"
        >
          <div className="bg-card border border-border rounded-sm p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <span className="text-xs font-medium">K</span>
              </div>
              <span className="text-sm font-medium">Kunde</span>
              <span className="text-xs text-muted-foreground ml-auto flex items-center gap-1">
                <Clock className="w-3 h-3" /> 17:00
              </span>
            </div>
            <p className="text-sm text-foreground">&quot;Hej, jeg vil gerne annullere min ordre #45678. Jeg fortrød købet.&quot;</p>
          </div>
    
        </motion.div>

        {/* Scenario Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-4 mb-8"
        >
          <button
            onClick={() => setActiveScenario(1)}
            className={cn(
              "px-4 py-2 rounded-sm text-sm font-medium transition-colors",
              activeScenario === 1
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border hover:bg-muted"
            )}
          >
            Scenarie 1: Ordre ikke sendt
          </button>
          <button
            onClick={() => setActiveScenario(2)}
            className={cn(
              "px-4 py-2 rounded-sm text-sm font-medium transition-colors",
              activeScenario === 2
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border hover:bg-muted"
            )}
          >
            Scenarie 2: Ordre allerede sendt
          </button>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeScenario === null ? (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <p className="text-muted-foreground">Klik på et scenarie ovenfor</p>
            </motion.div>
          ) : activeScenario === 1 ? (
            <motion.div
              key="scenario1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-4xl mx-auto"
            >
              {/* Timeline */}
              <div className="flex items-center justify-center gap-2 mb-6 text-sm text-muted-foreground">
                <Zap className="w-4 h-4 text-primary" />
                <span>Wilmo svarer kl. 17:02</span>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Steps */}
                <div className="space-y-3">
                  {wilmoSteps.map((step, i) => (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 p-3 bg-card border border-border rounded-sm"
                    >
                      <div className="w-8 h-8 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                        <step.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm text-foreground flex-1">{step.label}</span>
                      <span className="text-xs font-medium text-muted-foreground tabular-nums">
                        {formatTime(step.time)}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Summary */}
                <div className="space-y-4">
                  <div className="p-6 bg-card border border-border rounded-sm">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Resultat</h3>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Håndteringstid</span>
                        <span className="text-lg font-semibold text-primary">{wilmoTotalTime} sekunder</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Ventetid for kunden</span>
                        <span className="text-lg font-semibold text-primary">0 sekunder</span>
                      </div>
                      
                      <div className="pt-4 border-t border-border">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-foreground">Total svartid</span>
                          <span className="text-2xl font-serif font-medium text-primary">~{wilmoTotalTime} sekunder</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-sm">
                    <p className="text-sm text-foreground">
                      <CheckCircle className="w-4 h-4 inline mr-2 text-primary" />
                      Ordren blev annulleret succesfuldt
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Kunden fik svar inden for sekunder — selv kl. 17:00
                    </p>
                  </div>

                  {/* Comparison */}
                  <div className="p-4 bg-muted/50 border border-border rounded-sm">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Sammenligning</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Manuel proces</span>
                      <span className="text-destructive font-medium">~15 timer</span>
                    </div>
                    <div className="flex justify-between items-center text-sm mt-1">
                      <span className="text-muted-foreground">Med Wilmo</span>
                      <span className="text-primary font-medium">~{wilmoTotalTime} sekunder</span>
                    </div>
                    <div className="mt-2 pt-2 border-t border-border">
                      <p className="text-xs text-primary font-medium">
                        {Math.round((15 * 3600) / wilmoTotalTime)}x hurtigere
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="scenario2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-4xl mx-auto"
            >
              {/* Timeline */}
              <div className="flex items-center justify-center gap-2 mb-6 text-sm text-muted-foreground">
                <Zap className="w-4 h-4 text-primary" />
                <span>Wilmo svarer kl. 17:02</span>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Steps */}
                <div className="space-y-3">
                  {scenario2Steps.map((step, i) => (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-sm border",
                        step.highlight 
                          ? "bg-primary/5 border-primary/30" 
                          : "bg-card border-border"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-sm flex items-center justify-center shrink-0",
                        "bg-primary/10"
                      )}>
                        <step.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm text-foreground flex-1">{step.label}</span>
                      <span className="text-xs font-medium text-muted-foreground tabular-nums">
                        {formatTime(step.time)}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Summary */}
                <div className="space-y-4">
                  <div className="p-6 bg-card border border-border rounded-sm">
                    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Resultat</h3>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Håndteringstid</span>
                        <span className="text-lg font-semibold text-primary">{scenario2TotalTime} sekunder</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Ventetid for kunden</span>
                        <span className="text-lg font-semibold text-primary">0 sekunder</span>
                      </div>
                      
                      <div className="pt-4 border-t border-border">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-foreground">Total svartid</span>
                          <span className="text-2xl font-serif font-medium text-primary">~{scenario2TotalTime} sekunder</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-sm">
                    <p className="text-sm text-foreground">
                      <CheckCircle className="w-4 h-4 inline mr-2 text-primary" />
                      Kunden informeret proaktivt
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Ved hvor pakken er og kan vælge at returnere
                    </p>
                  </div>

                  {/* Comparison */}
                  <div className="p-4 bg-muted/50 border border-border rounded-sm">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Sammenligning med manuel</p>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ekstra support tid</span>
                        <span className="text-primary font-medium">0 min</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Kundetilfredshed</span>
                        <span className="text-primary font-medium">Høj</span>
                      </div>
                    </div>
                    <div className="mt-2 pt-2 border-t border-border">
                      <p className="text-xs text-primary font-medium">
                        Kunden fik live tracking og returmulighed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
