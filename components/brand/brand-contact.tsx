"use client"

import { motion } from "framer-motion"
import { Mail, MessageSquare } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function BrandContact() {
  return (
    <section className="py-16 lg:py-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-sm bg-primary/10 mb-6">
            <MessageSquare className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-3xl font-serif font-medium text-foreground tracking-tight mb-4">
            Media Inquiries
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            For press inquiries, interview requests, or media partnerships, please
            reach out to our communications team. We typically respond within 24
            hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="mailto:press@wilmo.ai">
              <Button size="lg">
                <Mail className="w-4 h-4" />
                press@wilmo.ai
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Contact Form
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
