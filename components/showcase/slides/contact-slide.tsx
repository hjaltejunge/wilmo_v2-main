"use client"

import { motion } from "framer-motion"
import { Mail, Calendar, ArrowRight, Globe } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const contactOptions = [
  {
    icon: Calendar,
    title: "Schedule a Meeting",
    description: "30-minute intro call to discuss investment opportunity",
    action: "Book Time",
    href: "/demo",
    primary: true,
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "hello@wilmo.ai",
    action: "Send Email",
    href: "mailto:hello@wilmo.ai",
    primary: false,
  },
]

const links = [
  { label: "Product Demo", href: "/demo" },
  { label: "Case Studies", href: "/cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "About Us", href: "/about" },
]

export function ContactSlide() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 relative bg-background overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Let&apos;s Connect
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Ready to join
            <br />
            <span className="text-primary">the future of support?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            We&apos;re raising our next round to accelerate product development and expand into new markets. Let&apos;s discuss how you can be part of it.
          </motion.p>
        </div>

        {/* Contact Options */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
          {contactOptions.map((option, i) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
            >
              <Link
                href={option.href}
                className={`block p-6 lg:p-8 rounded-sm border transition-all group ${
                  option.primary
                    ? "bg-primary/5 border-primary hover:bg-primary/10"
                    : "bg-card border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-sm flex items-center justify-center shrink-0 ${
                    option.primary ? "bg-primary/20" : "bg-muted"
                  }`}>
                    <option.icon className={`w-6 h-6 ${option.primary ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground">{option.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{option.description}</p>
                    <span className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                      {option.action}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative rounded-sm bg-primary overflow-hidden max-w-4xl mx-auto"
        >
          {/* Grid background */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 right-0 h-px bg-white" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-white" />
            <div className="absolute top-0 bottom-0 left-1/4 w-px bg-white" />
            <div className="absolute top-0 bottom-0 right-1/4 w-px bg-white" />
          </div>

          <div className="relative px-8 py-12 lg:px-16 lg:py-16 text-center">
            <Globe className="w-12 h-12 text-primary-foreground/80 mx-auto mb-6" />
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-primary-foreground">
              The future of customer support is autonomous
            </h3>
            <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">
              Join us in building AI that doesn&apos;t just assist—it resolves.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/demo">
                <Button variant="cta-primary" size="lg" className="gap-2">
                  Schedule a Call
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="mailto:hello@wilmo.ai">
                <Button variant="cta-outline" size="lg">
                  hello@wilmo.ai
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Footer links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-6"
        >
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
