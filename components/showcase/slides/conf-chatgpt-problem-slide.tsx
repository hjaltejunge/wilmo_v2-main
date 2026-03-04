"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Unplug } from "lucide-react"

const techStack = [
  { name: "Shopify", logo: "/assets/integrations/shopify-icon-logo.webp" },
  { name: "Smartpack", logo: "/assets/integrations/smartpack-icon-logo.svg" },
  { name: "Reversio", logo: "/assets/integrations/reversio-icon-logo.webp" },
  { name: "GLS", logo: "/assets/integrations/gls-logo.webp" },
  { name: "Postnord", logo: "/assets/integrations/postnord-logo.webp" },
  { name: "DAO", logo: "/assets/integrations/dao-logo.webp" },
]

const ticketingSystem = { name: "Herodesk", logo: "/assets/integrations/herodesk-logo.webp" }

export function ConfChatGPTProblemSlide() {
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
            Problemet med &quot;AI&quot;
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground"
          >
            De brugte <span className="text-destructive">ChatGPT</span> til at skrive udkast
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Medarbejderne spurgte ChatGPT om hjælp — men den er ikke forbundet til noget
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Tech Stack */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Viamajas tech stack
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              {techStack.map((integration, i) => {
                const isSvg = integration.logo.endsWith(".svg")
                return (
                  <motion.div
                    key={integration.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.05 }}
                    className="flex items-center gap-3 px-4 py-3 border border-border rounded-sm bg-card"
                  >
                    <div className={`relative w-8 h-8 ${isSvg ? "bg-white" : "bg-background"} rounded flex items-center justify-center overflow-hidden`}>
                      <Image
                        src={integration.logo}
                        alt={integration.name}
                        width={32}
                        height={32}
                        className="object-contain p-1"
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground">{integration.name}</span>
                  </motion.div>
                )
              })}
            </div>

            {/* Separator */}
            <div className="my-6 border-t border-border" />

            {/* Ticketing System */}
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4 text-center">
              Ticketing System
            </h3>
            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.55 }}
                className="flex items-center gap-3 px-4 py-3 border border-border rounded-sm bg-card"
              >
                <div className="relative w-8 h-8 bg-background rounded flex items-center justify-center overflow-hidden">
                  <Image
                    src={ticketingSystem.logo}
                    alt={ticketingSystem.name}
                    width={32}
                    height={32}
                    className="object-contain p-1"
                  />
                </div>
                <span className="text-sm font-medium text-foreground">{ticketingSystem.name}</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: ChatGPT Screenshot */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-sm overflow-hidden border border-border shadow-lg">
              <Image
                src="/assets/slides/chatgpt-screenshot.png"
                alt="ChatGPT interface"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>

            {/* Disconnected lines */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-4 p-4 bg-card border border-dashed border-destructive/30 rounded-sm"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Unplug className="w-4 h-4 text-destructive" />
                <span>ChatGPT kan ikke:</span>
              </div>
              <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="text-destructive">✗</span> Se kundens ordrer i Shopify
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-destructive">✗</span> Tjekke tracking i Smartpack
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-destructive">✗</span> Oprette returer i Reversio
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-destructive">✗</span> Svare med korrekt leveringstid
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
