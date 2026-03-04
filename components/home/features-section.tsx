"use client"

import { Zap, Globe, HeartHandshake, Puzzle } from "lucide-react"
import Link from "next/link"
import { SectionHeader } from "@/components/patterns"

const features = [
  {
    icon: Puzzle,
    title: "Fully Integrated",
    description: "integrations-link",
  },
  { icon: Zap, title: "Instant Responses", description: "Sub-60-second response times, 24/7. Customers never wait." },
  { icon: Globe, title: "Multilingual Support", description: "Native support for 40+ languages without extra hiring." },
  { icon: HeartHandshake, title: "Human Handoff", description: "Seamless escalation when AI knows to step back." },
]

export function FeaturesSection() {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <SectionHeader
            label="Platform"
            title={<>Designed for AI agents</>}
          />

          {/* Features Grid - 2 column with borders */}
          <div className="mt-16 grid md:grid-cols-2 gap-0 border border-border rounded-sm">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`group p-6 lg:p-8 ${
                  i % 2 === 0 ? "md:border-r border-border" : ""
                } ${i < 4 ? "border-b border-border" : ""}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {feature.title === "Fully Integrated" ? (
                        <>
                          With Shopify, Warehouse, Return portals and{" "}
                          <Link
                            href="/integrations"
                            className="text-primary hover:text-primary/80 underline underline-offset-2 transition-colors"
                          >
                            +30 integrations
                          </Link>
                        </>
                      ) : (
                        feature.description
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}
