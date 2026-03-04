"use client"

import { motion } from "framer-motion"
import { Linkedin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { BRAND } from "@/lib/asset-paths"

const team = [
  {
    name: "Villads Leth",
    role: "Founder & CEO",
    bio: "Building the future of customer support. On a mission to make AI handle 100% of e-commerce support by 2030.",
    linkedin: "https://www.linkedin.com/in/villads-leth/",
    image: "/assets/team/villads-leth.webp",
  },
  {
    name: "Albert Overgaard",
    role: "Founding Sales",
    bio: "Driving growth and customer success. Helping e-commerce brands transform their support operations with AI.",
    linkedin: "https://www.linkedin.com/in/albert-overgaard-62a90630a/",
    image: "/assets/team/albert-overgaard.webp",
  },
]

const highlights = [
  { label: "Founded", value: "2024" },
  { label: "Based in", value: "Denmark" },
  { label: "Mission", value: "By 2030, no humans in support" },
]

export function TeamSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Team
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Built by operators
            <br />
            <span className="text-primary">who lived the problem</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Founding Team */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Founding Team
            </h3>
            <div className="space-y-4">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="p-6 lg:p-8 bg-card border border-border rounded-sm"
                >
                  <div className="flex items-start gap-5">
                    {/* Profile image */}
                    <div className="w-20 h-20 rounded-sm overflow-hidden shrink-0">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-foreground">{member.name}</h4>
                      <p className="text-primary font-medium">{member.role}</p>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {member.bio}
                      </p>
                      <Link
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-sm text-primary hover:underline"
                      >
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Company highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 grid grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden"
            >
              {highlights.map((item, i) => (
                <div
                  key={item.label}
                  className={`p-4 bg-card text-center ${i < 2 ? "border-r border-border" : ""}`}
                >
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm font-medium text-foreground">
                    {item.value}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Vision & Logo */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-6">
              Our Vision
            </h3>

            {/* Logo and brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-card border border-border rounded-sm flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 mb-6">
                <Image
                  src={BRAND.logo}
                  alt="Wilmo"
                  width={96}
                  height={96}
                  className="w-full h-full object-contain"
                />
              </div>
              <h4 className="text-2xl font-serif font-medium text-foreground">
                Wilmo<span className="text-primary">.ai</span>
              </h4>
              <p className="mt-2 text-muted-foreground">
                AI Customer Support for E-commerce
              </p>
            </motion.div>

            {/* Vision quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-6 p-6 bg-primary/5 border border-primary/20 rounded-sm"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl font-serif text-primary">&ldquo;</div>
                <div>
                  <p className="text-lg font-serif text-foreground leading-relaxed">
                    By 2030, no humans should work in customer support.
                  </p>
                  <p className="mt-4 text-sm text-muted-foreground">
                    We&apos;re building the AI to make that possible—starting with e-commerce, where the problem is most acute and the data is most structured.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-6 p-5 bg-card border border-border rounded-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Get in touch</p>
                  <p className="text-sm text-muted-foreground">hello@wilmo.ai</p>
                </div>
                <div className="text-sm text-muted-foreground">
                  wilmo.ai
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
