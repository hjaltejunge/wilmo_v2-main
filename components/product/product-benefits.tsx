import { CheckCircle2 } from "lucide-react"
import { SectionHeader } from "@/components/patterns"

const benefits = [
  {
    stat: "80%",
    label: "Automation Rate",
    description: "Average percentage of inquiries fully automated without human intervention.",
  },
  {
    stat: "<30s",
    label: "Response Time",
    description: "Customers receive instant responses, no more waiting in queues.",
  },
  {
    stat: "24/7",
    label: "Availability",
    description: "Support your customers around the clock, every day of the year.",
  },
  {
    stat: "40+",
    label: "Languages",
    description: "Native multilingual support without hiring additional staff.",
  },
]

const highlights = [
  "Reduce support costs by up to 60%",
  "Improve customer satisfaction scores",
  "Free your team for complex issues",
  "Launch in days, not months",
  "No technical expertise required",
  "Enterprise-grade security",
]

export function ProductBenefits() {
  return (
    <section className="py-24 lg:py-32 border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Benefits"
          title={<>Why e-commerce brands<br />choose Wilmo</>}
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-border rounded-sm overflow-hidden bg-card">
          {benefits.map((benefit, i) => (
            <div
              key={benefit.label}
              className={`p-6 lg:p-8 text-center ${
                i < benefits.length - 1 ? "border-b sm:border-b-0 sm:border-r border-border" : ""
              } ${
                i === 1 ? "sm:border-r-0 lg:border-r" : ""
              } ${
                i < 2 ? "sm:border-b lg:border-b-0" : ""
              }`}
            >
              <div className="text-4xl lg:text-5xl font-serif font-medium text-primary">
                {benefit.stat}
              </div>
              <div className="mt-2 text-sm font-semibold text-foreground uppercase tracking-wider">
                {benefit.label}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {highlights.map((highlight) => (
            <div key={highlight} className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm text-foreground">{highlight}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
