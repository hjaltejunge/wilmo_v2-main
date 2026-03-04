"use client"

import { motion } from "framer-motion"
import { Users } from "lucide-react"
import Image from "next/image"

export function BridgeAskSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30 relative">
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
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            The Ask
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            1M DKK <span className="text-primary">@ 50M</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-3 text-sm text-muted-foreground"
          >
            On a convertible note with a Pre Money valuation of 50M DKK
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Use of Funds */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-card border border-border rounded-sm"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">Use of Funds</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm overflow-hidden">
                  <Image
                    src="/assets/team/magnus-sondergaard.jpeg"
                    alt="Magnus"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-medium text-foreground">Hire Sales</div>
                  <div className="text-sm text-muted-foreground">Magnus</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm overflow-hidden">
                  <Image
                    src="/assets/team/lasse-osmann.jpeg"
                    alt="Lasse Osmann"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="font-medium text-foreground">Hire Customer Success</div>
                  <div className="text-sm text-muted-foreground">Lasse Osmann</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center">
                  <Users className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <div className="font-medium text-foreground">Hire Sales</div>
                  <div className="text-sm text-muted-foreground">Not found yet</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Round History */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-8 bg-card border border-border rounded-sm"
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">Funding Journey</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-dashed border-border">
                <div>
                  <div className="text-sm text-muted-foreground">Nov 2025</div>
                  <div className="font-medium text-foreground">Angel</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-foreground">1M DKK</div>
                  <div className="text-sm text-muted-foreground">@ 13M</div>
                </div>
              </div>
              <div className="flex items-center justify-between pb-4 border-b border-dashed border-border">
                <div>
                  <div className="text-sm text-primary">Feb 2026</div>
                  <div className="font-medium text-primary">Angel</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-primary">1M DKK</div>
                  <div className="text-sm text-muted-foreground">@ 50M</div>
                </div>
              </div>
              <div className="flex items-center justify-between opacity-60">
                <div>
                  <div className="text-sm text-muted-foreground">Apr 2026</div>
                  <div className="font-medium text-foreground">Pre-seed</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-foreground">15M DKK</div>
                  <div className="text-sm text-muted-foreground">@ 100M</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block px-6 py-3 bg-primary/5 border border-primary/20 rounded-sm">
            <span className="text-muted-foreground">Previous round was </span>
            <span className="text-primary font-medium">10x oversubscribed</span>
          </div>
        </motion.div>

        {/* Current Investors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.55 }}
          className="mt-10 text-center"
        >
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Current Investors
          </h3>
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://www.linkedin.com/in/rasmus-hjorth-sindberg-5626a01b/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="w-14 h-14 rounded-sm overflow-hidden border border-border group-hover:border-primary transition-colors">
                <Image
                  src="/assets/investors/rasmus-sindberg.png"
                  alt="Rasmus Sindberg"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/esbenfriisjensen/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="w-14 h-14 rounded-sm overflow-hidden border border-border group-hover:border-primary transition-colors">
                <Image
                  src="/assets/investors/esben-friis-jensen.png"
                  alt="Esben Friis Jensen"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
            </a>
            <a
              href="https://www.linkedin.com/in/sebastianseilund/"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <div className="w-14 h-14 rounded-sm overflow-hidden border border-border group-hover:border-primary transition-colors">
                <Image
                  src="/assets/investors/sebastian-seilund.png"
                  alt="Sebastian Seilund"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
            </a>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Invested both in Alvas.ai and Wilmo.ai
          </p>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 flex items-center justify-center gap-4"
        >
          <div className="w-12 h-12 rounded-sm overflow-hidden">
            <Image
              src="/assets/team/villads-leth.webp"
              alt="Villads Leth"
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left">
            <div className="font-medium text-foreground">Villads Leth</div>
            <div className="text-sm text-muted-foreground">villads@wilmo.ai</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
