import { SectionHeader } from "@/components/patterns"

interface ResolutionTimeData {
  before: { value: string; label: string; sublabel: string }
  after: { value: string; label: string; sublabel: string }
  aiOnly: { value: string; label: string; sublabel: string }
}

interface CaseResolutionTimeProps {
  data: ResolutionTimeData
}

export function CaseResolutionTime({ data }: CaseResolutionTimeProps) {
  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Resolution Time"
          title="Customers now get answers the same day, not days later."
        />

        <div className="mt-12 grid md:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden">
          <div className="p-6 lg:p-8 border-b md:border-b-0 md:border-r border-border bg-card">
            <p className="text-4xl font-bold text-foreground">{data.before.value}</p>
            <p className="mt-2 text-sm font-medium text-foreground">{data.before.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{data.before.sublabel}</p>
          </div>
          <div className="p-6 lg:p-8 border-b md:border-b-0 md:border-r border-border bg-card">
            <p className="text-4xl font-bold text-foreground">{data.after.value}</p>
            <p className="mt-2 text-sm font-medium text-foreground">{data.after.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{data.after.sublabel}</p>
          </div>
          <div className="p-6 lg:p-8 bg-primary/5">
            <p className="text-4xl font-bold text-primary">{data.aiOnly.value}</p>
            <p className="mt-2 text-sm font-medium text-foreground">{data.aiOnly.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">{data.aiOnly.sublabel}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
