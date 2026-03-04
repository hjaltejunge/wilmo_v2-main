"use client"

import { motion } from "framer-motion"
import { SectionHeader } from "@/components/patterns"
import { ChannelsTable } from "@/components/features/channels-table"

export function ChannelsCapabilities() {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Feature Parity"
          title="Same AI, every channel"
          description="Full feature parity across all active channels. Upcoming channels will launch with the same complete capability set."
          align="center"
          maxWidth="lg"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 max-w-4xl mx-auto"
        >
          <ChannelsTable showUpcoming />
        </motion.div>
      </div>
    </section>
  )
}
