import Image from "next/image"
import Link from "next/link"
import { integrations } from "@/lib/integrations-data"
import { SectionHeader } from "@/components/patterns"

interface TechStackData {
  current: string[]
  migratedFrom: string
  migrationNote: string
}

interface CaseTechStackProps {
  data: TechStackData
}

const integrationLogos: Record<string, string> = {
  Shopify: "/assets/integrations/shopify-icon-logo.webp",
  Smartpack: "/assets/integrations/smartpack-icon-logo.svg",
  Reversio: "/assets/integrations/reversio-icon-logo.webp",
  Returnflows: "/assets/integrations/returnflows-icon-logo.webp",
  Bring: "/assets/integrations/bring-icon-logo.png",
  Homerunner: "/assets/integrations/homerunner-icon-logo.webp",
  GLS: "/assets/integrations/gls-logo.webp",
  Postnord: "/assets/integrations/postnord-logo.webp",
  PostNord: "/assets/integrations/postnord-logo.webp",
  DAO: "/assets/integrations/dao-logo.webp",
  Herodesk: "/assets/integrations/herodesk-logo.webp",
  Gorgias: "/assets/integrations/gorgias-icon-logo.png",
  Shipmondo: "/assets/integrations/shipmondo-icon-logo.webp",
}

// Map integration display names to slugs
// Handles case variations (e.g., "Postnord" vs "PostNord")
function getIntegrationSlug(integrationName: string): string | null {
  // First try exact match
  let integration = integrations.find((i) => i.name === integrationName)
  
  // If no exact match, try case-insensitive match
  if (!integration) {
    integration = integrations.find((i) => i.name.toLowerCase() === integrationName.toLowerCase())
  }
  
  return integration?.slug || null
}

export function CaseTechStack({ data }: CaseTechStackProps) {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Tech Stack"
          title="The integrations powering their AI-driven support"
          align="center"
        />

        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {data.current.map((integration) => {
              const logoPath = integrationLogos[integration]
              const isSvg = logoPath?.endsWith(".svg")
              const slug = getIntegrationSlug(integration)
              const BadgeContent = (
                <>
                  {logoPath ? (
                    <div className={`relative w-8 h-8 ${isSvg ? "bg-white" : "bg-background"} rounded flex items-center justify-center overflow-hidden`}>
                      <Image
                        src={logoPath}
                        alt={integration}
                        width={32}
                        height={32}
                        className="object-contain p-1"
                      />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center">
                      <span className="text-xs font-medium text-muted-foreground">{integration[0]}</span>
                    </div>
                  )}
                  <span className="text-sm font-medium text-foreground">{integration}</span>
                </>
              )

              if (slug) {
                return (
                  <Link
                    key={integration}
                    href={`/integrations/${slug}`}
                    className="flex items-center gap-3 px-4 py-3 border border-border rounded-sm bg-card hover:border-primary/50 hover:bg-secondary/30 transition-colors"
                  >
                    {BadgeContent}
                  </Link>
                )
              }

              return (
                <div
                  key={integration}
                  className="flex items-center gap-3 px-4 py-3 border border-border rounded-sm bg-card hover:border-primary/50 transition-colors"
                >
                  {BadgeContent}
                </div>
              )
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-border flex justify-center">
            <Link
              href={`/academy/${data.migratedFrom.toLowerCase()}`}
              className="flex items-center gap-4 px-6 py-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <Image
                src={integrationLogos[data.migratedFrom] || `/assets/integrations/${data.migratedFrom.toLowerCase()}-logo.webp`}
                alt={data.migratedFrom}
                width={28}
                height={28}
                className="rounded"
              />
              <div>
                <p className="text-sm font-medium text-foreground">One-click migration from {data.migratedFrom}</p>
                <p className="text-xs text-muted-foreground">Completed in <span className="text-primary font-semibold">5 minutes</span></p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
