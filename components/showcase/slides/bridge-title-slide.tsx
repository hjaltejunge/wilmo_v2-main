"use client"

import { motion } from "framer-motion"
import { Play, ExternalLink } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function BridgeTitleSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center relative bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-12">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-foreground max-w-3xl mx-auto"
          >
            Wilmo has already replaced humans in customer support
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-lg sm:text-xl text-muted-foreground"
          >
            Now it&apos;s time to <span className="text-foreground font-medium">scale</span>.
          </motion.p>
        </div>

        {/* Two columns: Demo Video + Case Study */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Demo Video */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
              See it in action
            </h3>
            <Link
              href="https://www.loom.com/share/af35776f4dea4510b22b0eaacc05ef75"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="relative aspect-video bg-card border border-border rounded-sm overflow-hidden hover:border-primary transition-colors">
                {/* Loom thumbnail placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 text-primary-foreground ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-sm font-medium text-foreground">Product Demo</div>
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    Watch on Loom <ExternalLink className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Viamaja Case Study */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
              Case Study
            </h3>
            <div className="p-6 bg-card border border-border rounded-sm">
              {/* Viamaja header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-sm overflow-hidden bg-white flex items-center justify-center p-1">
                  <Image
                    src="/assets/customers/viamaja-logo.svg"
                    alt="Viamaja"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Viamaja</div>
                  <div className="text-xs text-muted-foreground">E-commerce</div>
                </div>
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="p-3 bg-muted/50 rounded-sm text-center">
                  <div className="text-2xl font-serif font-medium text-primary">78%</div>
                  <div className="text-xs text-muted-foreground">Autopilot</div>
                </div>
                <div className="p-3 bg-muted/50 rounded-sm text-center">
                  <div className="text-2xl font-serif font-medium text-foreground">1.2M</div>
                  <div className="text-xs text-muted-foreground">DKK saved/year</div>
                </div>
                <div className="p-3 bg-muted/50 rounded-sm text-center">
                  <div className="text-2xl font-serif font-medium text-foreground">26</div>
                  <div className="text-xs text-muted-foreground">days to deploy</div>
                </div>
                <div className="p-3 bg-muted/50 rounded-sm text-center">
                  <div className="text-2xl font-serif font-medium text-foreground">86%</div>
                  <div className="text-xs text-muted-foreground">faster resolution</div>
                </div>
              </div>

              {/* Testimonial */}
              <div className="pt-4 border-t border-dashed border-border">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-sm overflow-hidden shrink-0">
                    <Image
                      src="/assets/customers/viamaja-soren.webp"
                      alt="Søren Nielsen"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground italic leading-relaxed">
                      &ldquo;It&apos;s amazing to see how quickly it creates value.&rdquo;
                    </p>
                    <p className="text-xs text-foreground mt-1">Søren Nielsen, Owner</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
