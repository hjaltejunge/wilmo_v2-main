import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Coins, Clock, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/patterns"
import { LightningIcon } from "@/components/ui/lightning-icon"

const viamajaCaseImages = [
  "/assets/case/viamaja-product-1.webp",
  "/assets/case/viamaja-product-2.webp",
  "/assets/case/viamaja-product-3.webp",
]

const viamajaContent = {
  headline: "Viamaja put their customer support on Autopilot",
  description:
    "In just 26 days, Viamaja was able to put their ticket system on autopilot and solve 78% of their customer tickets with our agent. The AI handles responses and actions like refunds, cancellations, and order updates automatically, saving time, cutting costs, and making customers happier.",
  quote: "It's amazing to see how quickly it creates value – both for customers and for the team.",
  author: "Søren Nielsen",
  role: "Owner of Viamaja",
  company: "Viamaja",
  companyInitials: "VM",
  logo: "/assets/case/viamaja-icon-logo.png",
  image: "/assets/customers/viamaja-soren.webp",
  stats: [
    { label: "Tickets on Autopilot", value: "78%" },
    { label: "DKK Saved / Year", value: "1.2 Million" },
    { label: "AI Resolution Time", value: "1h 33m" },
    { label: "Faster Resolution", value: "86%" },
  ],
  journey: [
    { date: "Dec 18", autopilot: "0%", title: "Go Live", description: "Viamaja migrates from Herodesk to Wilmo" },
    { date: "Dec 27", autopilot: "4%", title: "Order Cancellations", description: "First Autopilot: Cancel order requests" },
    { date: "Dec 31", autopilot: "8%", title: "Damaged in Transit", description: "Handling damaged item reports" },
    { date: "Jan 2", autopilot: "41%", title: "Defects & Returns", description: "+33% Autopilot in one day" },
    { date: "Jan 12", autopilot: "67%", title: "Shipping Inquiries", description: '"Where is my order?"' },
    { date: "Jan 13", autopilot: "78%", title: "Stock & Pre-Sales", description: "78% total Autopilot achieved" },
  ],
  resolutionTime: {
    before: "70h",
    after: "10h",
    aiOnly: "1h 33m",
  },
}

export function ViamajaCaseStudy() {
  const iconMap: Record<string, typeof Coins> = {
    "DKK Saved / Year": Coins,
    "AI Resolution Time": Clock,
    "Faster Resolution": TrendingUp,
  }

  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Case Study"
          title={viamajaContent.headline}
        />
        <div className="mt-12">
          <div className="grid md:grid-cols-5 gap-0 border border-border rounded-sm overflow-hidden">
            <div className="md:col-span-2 border-r border-border">
              <div className="relative h-full min-h-[300px] md:min-h-full">
                <Image
                  src={viamajaCaseImages[0]}
                  alt="Viamaja Case Study"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
            <div className="p-8 lg:p-10 bg-card md:col-span-3">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-dashed border-border">
                <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center">
                  <Image
                    src={viamajaContent.logo}
                    alt={viamajaContent.company}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm font-medium text-muted-foreground">{viamajaContent.company}</span>
              </div>
              <p className="text-foreground leading-relaxed mb-6">{viamajaContent.description}</p>
              <div className="mt-8">
                <div className="grid md:grid-cols-2 gap-0 border border-border rounded-sm">
                  {viamajaContent.stats.map((stat, i) => {
                    const Icon = iconMap[stat.label]
                    const isAutopilot = stat.label === "Tickets on Autopilot"
                    return (
                      <div
                        key={i}
                        className={`p-6 lg:p-8 ${
                          i % 2 === 0 ? "md:border-r border-border" : ""
                        } ${i < 2 ? "border-b border-border" : ""}`}
                      >
                        <div className="flex items-start gap-4">
                          {isAutopilot ? (
                            <LightningIcon size="lg" />
                          ) : Icon ? (
                            <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
                              <Icon className="w-6 h-6 text-primary" />
                            </div>
                          ) : null}
                          <div>
                            <p className="text-base font-semibold text-foreground">{stat.value}</p>
                            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{stat.label}</p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="mt-6 pt-6">
                <Link href="/cases/viamaja">
                  <Button className="w-full md:w-auto gap-2">
                    Read Full Case Study
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
