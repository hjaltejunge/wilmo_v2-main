"use client"

import { motion } from "framer-motion"
import { MessageSquare, Mail, RefreshCcw, Search, CreditCard, Globe } from "lucide-react"

const channels = [
  { icon: MessageSquare, title: "Live Chat", description: "Real-time AI responses on your website" },
  { icon: Mail, title: "Email", description: "Automated email ticket resolution" },
]

const actions = [
  { icon: Search, title: "Order Lookup", description: "Real-time order status and tracking" },
  { icon: RefreshCcw, title: "Returns", description: "Automated return processing" },
  { icon: CreditCard, title: "Refunds", description: "Instant refund approvals" },
  { icon: Globe, title: "Multi-language", description: "Support in 50+ languages" },
]

export function ProductSlide() {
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
            Product
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground"
          >
            Built for AI agents,
            <br />
            <span className="text-primary">not humans</span>
          </motion.h2>
        </div>

        {/* Channels */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {channels.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="p-6 lg:p-8 bg-primary/5 border border-primary/20 rounded-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Actions Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 border border-border rounded-sm overflow-hidden">
          {actions.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + 0.05 * i }}
              className={`p-6 bg-card ${i < 4 && i !== 3 ? "border-r border-border" : ""}`}
            >
              <item.icon className="w-8 h-8 text-primary mb-4" />
              <h4 className="font-semibold text-foreground">{item.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-4">
            Integrates with 30+ platforms
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {["Shopify", "WooCommerce", "Magento", "DHL", "PostNord", "Zendesk", "Freshdesk"].map((platform) => (
              <span
                key={platform}
                className="px-4 py-2 text-sm font-medium bg-card border border-border rounded-sm text-muted-foreground"
              >
                {platform}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
