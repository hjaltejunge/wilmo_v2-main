"use client"

import { ArrowLeft, Settings, User, Mail, Tag, Send } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { IntegrationIcon } from "@/components/integrations/integration-icon"
import { LoomEmbed } from "@/components/ui/loom-embed"
import type { IconName } from "@/lib/integrations-data"

const categoryLabels: Record<string, string> = {
  ecommerce: "E-commerce",
  helpdesk: "Helpdesk",
  shipping: "Shipping",
  email: "Email",
  warehouse: "Warehouse",
  returns: "Returns",
  migrations: "Migrations",
  guide: "Guide",
}

const generalIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Settings,
  User,
  Mail,
  Tag,
  Send,
}


interface GuideInfo {
  name: string
  description: string
  logo?: string | null
  iconName?: string
  category?: string
}

interface AcademyGuideHeroProps {
  guideInfo: GuideInfo
  videoUrl?: string | null
}

export function AcademyGuideHero({ guideInfo, videoUrl }: AcademyGuideHeroProps) {
  const isIntegration = guideInfo.logo || (guideInfo.iconName && !generalIcons[guideInfo.iconName])
  const GeneralIcon = guideInfo.iconName ? generalIcons[guideInfo.iconName] : null

  return (
    <section className="pt-28 pb-16 lg:pt-36 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <Link
            href="/academy"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Academy
          </Link>
        </div>

        <div className={`${videoUrl ? "grid lg:grid-cols-2 gap-8 lg:gap-12 items-center" : ""}`}>
          <div className={videoUrl ? "" : "max-w-3xl"}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-sm bg-card border border-border flex items-center justify-center overflow-hidden">
                {guideInfo.logo ? (
                  <Image
                    src={guideInfo.logo}
                    alt={`${guideInfo.name} logo`}
                    width={48}
                    height={48}
                    className="object-contain"
                  />
                ) : isIntegration && guideInfo.iconName ? (
                  <IntegrationIcon name={guideInfo.iconName as IconName} className="w-8 h-8 text-primary" />
                ) : GeneralIcon ? (
                  <GeneralIcon className="w-8 h-8 text-primary" />
                ) : (
                  <Settings className="w-8 h-8 text-primary" />
                )}
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground">
              {guideInfo.name}
            </h1>

            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {guideInfo.description}
            </p>

            {guideInfo.category && (
              <div className="mt-6">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-secondary border border-border text-sm">
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium text-foreground capitalize">
                    {categoryLabels[guideInfo.category] || guideInfo.category}
                  </span>
                </span>
              </div>
            )}
          </div>

          {videoUrl && (
            <LoomEmbed
              videoUrl={videoUrl}
              title={`${guideInfo.name} setup guide video`}
              className="rounded-sm overflow-hidden border border-border shadow-lg"
            />
          )}
        </div>
      </div>
    </section>
  )
}
