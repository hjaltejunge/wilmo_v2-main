"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { AlertCircle, Phone, Mail } from "lucide-react"
import { TEAM } from "@/lib/asset-paths"

const contacts = [
  {
    name: "Hjalte",
    role: "Growth",
    image: "/assets/team/hjalte.png",
  },
  {
    name: "Lasse",
    role: "Sales",
    image: TEAM.lasseMarkussen,
  },
  {
    name: "Villads",
    role: "CEO",
    image: TEAM.villadsLeth,
  },
]

export function ConfBackupSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-sm bg-destructive/10 text-destructive text-sm font-medium px-4 py-2 mb-6"
          >
            <AlertCircle className="w-4 h-4" />
            Backup Plan
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Hvis noget går galt
          </motion.h2>
        </div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="p-8 bg-card border border-border rounded-sm">
            <p className="text-lg text-center text-muted-foreground mb-8">
              Ræk ud til os, så overfører vi{" "}
              <span className="text-primary font-medium">15 kr</span> tilbage til dig
            </p>

            <div className="grid grid-cols-3 gap-6">
              {contacts.map((contact, i) => (
                <motion.div
                  key={contact.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 rounded-sm overflow-hidden mx-auto mb-3 border border-border">
                    <Image
                      src={contact.image}
                      alt={contact.name}
                      width={80}
                      height={80}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="font-medium text-foreground">{contact.name}</div>
                  <div className="text-sm text-muted-foreground">{contact.role}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Reassurance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-primary/5 border border-primary/20 rounded-sm">
            <span className="text-muted-foreground">Bare rolig — vi har testet det grundigt 😄</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
