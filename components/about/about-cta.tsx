import { Briefcase } from "lucide-react"
import { PrimaryCTA } from "@/components/patterns"

export function AboutCTA() {
  return (
    <PrimaryCTA
      title="Join Us on Our Mission"
      description="We're building the future of customer support. Want to be part of it?"
      buttons={[
        {
          label: "View Open Positions",
          href: "https://careers.wilmo.ai/careers",
          showArrow: true,
          external: true,
        },
      ]}
      icon={Briefcase}
      background="grid"
      borderTop
    />
  )
}
