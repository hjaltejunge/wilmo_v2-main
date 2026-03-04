import { Check } from "lucide-react"
import Link from "next/link"

interface MigrationData {
  title: string
  subtitle: string
  description: string
  features: string[]
}

interface CaseMigrationProps {
  data: MigrationData
}

function parseDescription(description: string) {
  const parts = description.split(/(Herodesk|Gorgias)/gi)
  return parts.map((part, index) => {
    const lower = part.toLowerCase()
    if (lower === "herodesk") {
      return (
        <Link
          key={index}
          href="/integrations/herodesk"
          className="text-primary hover:underline font-medium"
        >
          {part}
        </Link>
      )
    }
    if (lower === "gorgias") {
      return (
        <Link
          key={index}
          href="/integrations/gorgias"
          className="text-primary hover:underline font-medium"
        >
          {part}
        </Link>
      )
    }
    return part
  })
}

export function CaseMigration({ data }: CaseMigrationProps) {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Seamless Migration</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
            {data.title}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">{data.subtitle}</p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden">
          <div className="p-6 lg:p-8 border-b md:border-b-0 md:border-r border-border bg-card">
            <p className="text-base text-muted-foreground leading-relaxed">{parseDescription(data.description)}</p>
          </div>
          <div className="p-6 lg:p-8 bg-secondary/30">
            <ul className="space-y-3">
              {data.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
