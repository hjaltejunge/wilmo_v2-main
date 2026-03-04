"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Mail, Globe, Linkedin } from "lucide-react"
import { BRAND, TEAM } from "@/lib/asset-paths"

export function ConfThankYouSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background relative">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]">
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
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-8"
        >
          <Image
            src={BRAND.logo}
            alt="Wilmo"
            width={80}
            height={80}
          />
        </motion.div>

        {/* Thank You */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-serif font-medium tracking-tight text-foreground"
          >
            Tak for i dag!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-xl text-muted-foreground"
          >
            Spørgsmål? Lad os snakke!
          </motion.p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact info card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="p-10 bg-card border border-border rounded-sm text-center h-full flex flex-col justify-center">
              <div className="w-32 h-32 rounded-sm overflow-hidden mx-auto mb-6 border border-border">
                <Image
                  src={TEAM.villadsLeth}
                  alt="Villads Leth"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">Villads Leth</h3>
              <p className="text-lg text-muted-foreground">Founder & CEO</p>

              <div className="mt-8 space-y-4">
                <a
                  href="mailto:villads@wilmo.ai"
                  className="flex items-center justify-center gap-3 text-lg text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>villads@wilmo.ai</span>
                </a>
                <a
                  href="https://wilmo.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 text-lg text-muted-foreground hover:text-primary transition-colors"
                >
                  <Globe className="w-5 h-5" />
                  <span>wilmo.ai</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* QR code card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="p-10 bg-card border border-border rounded-sm text-center h-full flex flex-col justify-center items-center">
              <div className="p-6 bg-white rounded-sm border border-border">
                <Image
                  src="/assets/slides/linkedin-villads-qr.png"
                  alt="LinkedIn QR Code"
                  width={200}
                  height={200}
                  className="w-[200px] h-[200px]"
                />
              </div>
              <div className="mt-6 flex items-center justify-center gap-2 text-lg text-muted-foreground">
                <Linkedin className="w-5 h-5" />
                <span>Scan for LinkedIn</span>
              </div>
            </div>
          </motion.div>
        </div>


      </div>
    </section>
  )
}
