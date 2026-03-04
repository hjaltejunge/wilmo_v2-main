"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Clock, Search, Package, XCircle, Mail, Coffee, CheckCircle, AlertTriangle, Truck, RotateCcw, CreditCard, Frown } from "lucide-react"
import { cn } from "@/lib/utils"

const scenario1Steps = [
  { icon: Search, label: "Slår kunden op i Shopify", time: 30 },
  { icon: Package, label: "Slår ordren op i Smartpack", time: 60 },
  { icon: CheckCircle, label: "Verificerer at ordren ikke er sendt", time: 10 },
  { icon: XCircle, label: "Annullerer i Shopify", time: 30 },
  { icon: Mail, label: "Bruger en makro", time: 10 },
  { icon: Coffee, label: "Tager en slurk kaffe", time: 20 },
  { icon: CheckCircle, label: "Erstatter navne og verificerer", time: 60 },
]

const scenario2Steps = [
  { icon: Search, label: "Slår kunden op i Shopify", time: 30 },
  { icon: Package, label: "Slår ordren op i Smartpack", time: 60 },
  { icon: AlertTriangle, label: "Opdager at ordren allerede er sendt", time: 10, highlight: true },
  { icon: Mail, label: "Skriver til kunden om situationen", time: 120 },
]

const scenario2Downstream = [
  { icon: Truck, label: "Pakken leveres alligevel", description: "Kunden modtager en pakke de ikke vil have" },
  { icon: Mail, label: "Kunden kontakter igen", description: "Ny ticket: 'Jeg sagde jeg ville annullere!'" },
  { icon: RotateCcw, label: "Returproces startes", description: "Returlabel genereres, kunden skal pakke og sende" },
  { icon: Package, label: "Retur modtages på lager", description: "5-10 dage senere, skal tjekkes og registreres" },
  { icon: CreditCard, label: "Refusion behandles", description: "Endnu en manuel handling" },
  { icon: Frown, label: "Dårlig kundeoplevelse", description: "Kunden er frustreret og vil måske ikke handle igen" },
]

function formatTime(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`
}

export function ConfManualTicketSlide() {
  const [activeScenario, setActiveScenario] = useState<1 | 2 | null>(null)

  const scenario1TotalTime = scenario1Steps.reduce((sum, s) => sum + s.time, 0)
  const scenario1WaitHours = 15 // 17:00 to 08:00 next day
  const scenario1ResponseHours = scenario1WaitHours + Math.ceil(scenario1TotalTime / 3600)

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-destructive uppercase tracking-wider"
          >
            Manuel håndtering
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground"
          >
            Ordre <span className="text-destructive">annullering</span>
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
          <p className="text-center text-sm text-muted-foreground mt-3">
            <AlertTriangle className="w-4 h-4 inline mr-1 text-destructive" />
            Support lukkede kl. 16:00
          </p>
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
                ? "bg-destructive text-destructive-foreground"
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
                <Clock className="w-4 h-4" />
                <span>Næste morgen kl. 08:00 — support ser ticketen</span>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Steps */}
                <div className="space-y-3">
                  {scenario1Steps.map((step, i) => (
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
                        <span className="text-lg font-semibold text-foreground">{formatTime(scenario1TotalTime)}</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Ventetid for kunden</span>
                        <span className="text-lg font-semibold text-destructive">{scenario1WaitHours} timer</span>
                      </div>
                      
                      <div className="pt-4 border-t border-border">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-foreground">Total svartid</span>
                          <span className="text-2xl font-serif font-medium text-destructive">~{scenario1ResponseHours} timer</span>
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
                      Men kunden ventede 15 timer på svar
                    </p>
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
              className="max-w-5xl mx-auto"
            >
              {/* Timeline */}
              <div className="flex items-center justify-center gap-2 mb-6 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>Næste morgen kl. 08:00 — men ordren blev sendt kl. 06:00</span>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Initial Steps */}
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Support forsøger at hjælpe</h3>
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
                            ? "bg-destructive/10 border-destructive/30" 
                            : "bg-card border-border"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-sm flex items-center justify-center shrink-0",
                          step.highlight ? "bg-destructive/20" : "bg-primary/10"
                        )}>
                          <step.icon className={cn("w-4 h-4", step.highlight ? "text-destructive" : "text-primary")} />
                        </div>
                        <span className="text-sm text-foreground flex-1">{step.label}</span>
                        <span className="text-xs font-medium text-muted-foreground tabular-nums">
                          {formatTime(step.time)}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-sm">
                    <p className="text-sm text-destructive font-medium">
                      For sent! Pakken er allerede på vej til kunden.
                    </p>
                  </div>
                </div>

                {/* Downstream Effects */}
                <div>
                  <h3 className="text-sm font-medium text-destructive uppercase tracking-wider mb-4">Konsekvenser</h3>
                  <div className="space-y-3">
                    {scenario2Downstream.map((item, i) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-start gap-3 p-3 bg-card border border-border rounded-sm"
                      >
                        <div className="w-8 h-8 rounded-sm bg-destructive/10 flex items-center justify-center shrink-0 mt-0.5">
                          <item.icon className="w-4 h-4 text-destructive" />
                        </div>
                        <div>
                          <span className="text-sm font-medium text-foreground">{item.label}</span>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Cost summary */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="mt-4 p-4 bg-destructive/10 border border-destructive/20 rounded-sm"
                  >
                    <h4 className="text-sm font-medium text-destructive mb-2">Ekstra omkostninger</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Fragtomkostning (ud)</span>
                        <span className="text-foreground">~45 kr.</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Returfragt</span>
                        <span className="text-foreground">~45 kr.</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Lagerbehandling</span>
                        <span className="text-foreground">~30 kr.</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ekstra support tid</span>
                        <span className="text-foreground">~15 min</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-destructive/20 mt-2">
                        <span className="font-medium text-destructive">Samlet ekstra</span>
                        <span className="font-semibold text-destructive">~120 kr. + tid</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
