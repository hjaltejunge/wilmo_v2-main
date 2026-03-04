"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingBag, Plug, Zap, Brain, X } from "lucide-react"
import Image from "next/image"

const reasons = [
  {
    icon: ShoppingBag,
    title: "For sælgende",
    description: "Chatbots prøver at sælge fremfor at løse problemer. Kunder vil have hjælp, ikke upsells.",
    image: "/assets/slides/chatbot-bodylab.png",
  },
  {
    icon: Plug,
    title: "Mangler integrationer",
    description: "De kan ikke slå ordrer op, tjekke tracking, eller lave refunds. De svarer kun på generelle spørgsmål.",
    image: "/assets/slides/chatbot-coolshop.png",
  },
  {
    icon: Zap,
    title: "For hurtige & dumme",
    description: "De bruger den hurtige og billige model fra OpenAI. Kvalitet koster tid og penge.",
  },
  {
    icon: Brain,
    title: "Lærer ikke",
    description: "De husker ikke tidligere samtaler eller lærer fra fejl. Samme dumme svar hver gang.",
  },
]

export function ConfWhyChatbotsFailSlide() {
  const [selectedImage, setSelectedImage] = useState<{ title: string; image: string } | null>(null)

  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-destructive uppercase tracking-wider"
          >
            Årsagen
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Hvorfor er kunder trætte af{" "}
            <span className="text-destructive">chatbots</span>?
          </motion.h2>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden max-w-4xl mx-auto">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className={`p-8 bg-card ${i < 2 ? "border-b border-border" : ""} ${i % 2 === 0 ? "md:border-r border-border" : ""} ${reason.image ? "cursor-pointer hover:bg-muted/50 transition-colors" : ""}`}
              onClick={() => reason.image && setSelectedImage({ title: reason.title, image: reason.image })}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-sm bg-destructive/10 flex items-center justify-center shrink-0">
                  <reason.icon className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {reason.title}
                    {reason.image && (
                      <span className="ml-2 text-xs text-muted-foreground font-normal">(klik for eksempel)</span>
                    )}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Traditionelle chatbots fejler fordi de mangler{" "}
            <span className="text-foreground font-medium">real-time data</span> og{" "}
            <span className="text-foreground font-medium">tilladelse til at handle</span>.
          </p>
        </motion.div>
      </div>

      {/* Image Dialog */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-2xl w-full bg-card rounded-sm overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="text-lg font-semibold text-foreground">{selectedImage.title}</h3>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-1 hover:bg-muted rounded-sm transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* Image */}
              <div className="p-4 flex items-center justify-center bg-muted/30">
                <Image
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  width={400}
                  height={600}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
