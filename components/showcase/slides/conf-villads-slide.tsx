"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { TEAM } from "@/lib/asset-paths"

const customers = [
  { name: "Coolshop", logo: "/assets/customers/alvas/coolshop-logo.png" },
  { name: "Bauhaus", logo: "/assets/customers/alvas/bauhaus-logo-official.svg" },
  { name: "Shaping New Tomorrow", logo: "/assets/customers/alvas/shaping-new-tomorrow-white.svg" },
  { name: "Planet Nusa", logo: "/assets/customers/alvas/planet-nusa-logo-new.png" },
  { name: "Sport24", logo: "/assets/customers/alvas/sport24-logo.png" },
]

export function ConfVilladsSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Hvem er jeg?
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Villads Leth
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-5xl mx-auto">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="w-64 h-64 lg:w-72 lg:h-72 rounded-sm overflow-hidden border border-border">
              <Image
                src={TEAM.villadsLeth}
                alt="Villads Leth"
                width={288}
                height={288}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-5 pl-4 border-l-2 border-primary/30"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-sm text-primary font-medium">20 år</div>
              <div className="text-lg text-foreground">Flyttede til Silicon Valley</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="py-6 -ml-4 pl-4 border-l-2 border-primary bg-primary/5 rounded-r-sm pr-4"
            >
              <div className="text-sm text-primary font-medium">Startede</div>
              <div className="text-2xl text-foreground font-medium">Alvas.ai — AI email marketing</div>
              <div className="mt-4 grid grid-cols-5 gap-3">
                {customers.map((customer) => (
                  <div
                    key={customer.name}
                    className="h-16 flex items-center justify-center p-3 bg-[#1a1a1a] rounded-sm overflow-hidden"
                  >
                    <Image
                      src={customer.logo}
                      alt={customer.name}
                      width={120}
                      height={48}
                      className="h-8 w-auto object-contain brightness-0 invert"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-sm text-primary font-medium">Solgte</div>
              <div className="text-lg text-foreground">Mine andele for 2 måneder siden</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className="text-sm text-primary font-medium">Nu</div>
              <div className="text-lg text-foreground font-medium">Founder & CEO @ Wilmo.ai</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
