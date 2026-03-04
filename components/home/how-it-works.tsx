import { SectionHeader } from "@/components/patterns"

const steps = [
  {
    number: "01",
    title: "Connect your integrations",
    bullets: ["Order systems", "Warehouse", "Shipping"],
  },
  {
    number: "02",
    title: "Migrate",
    bullets: ["Zendesk", "Herodesk", "Gorgias"],
  },
  {
    number: "03",
    title: "Train your agents",
    bullets: ["Upload documents", "Master prompt", "Human edits"],
  },
  {
    number: "04",
    title: "1% autopilot per day",
    bullets: ["50% in 30 days", "75% in 60 days", "95% in 90 days"],
  },
]

export function HowItWorks() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/30 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionHeader
          label="Process"
          title="From setup to scale in four steps"
        />

        {/* Steps - horizontal with dotted connectors */}
        <div className="mt-16">
          <div className="grid md:grid-cols-4 gap-0 border border-border rounded-sm overflow-hidden bg-card">
            {steps.map((step, i) => (
              <div key={step.number} className={`relative p-6 ${i < 3 ? "md:border-r border-border" : ""}`}>
                <span className="text-5xl font-bold text-primary/15 font-mono">{step.number}</span>
                <h3 className="mt-3 text-base font-semibold text-foreground">{step.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {step.bullets.map((bullet, index) => (
                    <li key={index}>• {bullet}</li>
                  ))}
                </ul>

                {/* Dotted connector on desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
