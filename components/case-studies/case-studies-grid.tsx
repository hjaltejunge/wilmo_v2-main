import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getPublishedCaseStudies, type CaseStudy } from "@/lib/case-studies-data"

function FeaturedCaseCard({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link
      href={`/cases/${caseStudy.slug}`}
      className="group block border border-border rounded-sm overflow-hidden bg-card hover:border-primary/50 transition-colors"
    >
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto">
          {caseStudy.image && (
            <Image
              src={caseStudy.image}
              alt={`${caseStudy.company} product`}
              fill
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <div className="flex items-center gap-3">
              {caseStudy.logo && (
                <div className="w-10 h-10 rounded-sm bg-white flex items-center justify-center">
                  <Image
                    src={caseStudy.logo}
                    alt={`${caseStudy.company} logo`}
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
              )}
              <div>
                <h3 className="font-semibold text-white">{caseStudy.company}</h3>
                <p className="text-xs text-white/70">{caseStudy.industry}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <h2 className="text-2xl lg:text-3xl font-serif font-medium tracking-tight mb-4">
            {caseStudy.company}
          </h2>
          <p className="text-muted-foreground mb-6">{caseStudy.description}</p>
          <div className="flex items-center gap-6 mb-6">
            {caseStudy.stats.slice(0, 2).map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-primary">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
          <Button className="gap-2 w-fit">
            Read case study <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Link>
  )
}

function CaseCardInner({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <>
      {caseStudy.image ? (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={caseStudy.image}
            alt={`${caseStudy.company} product`}
            fill
            className="object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute top-4 left-4">
            {caseStudy.logo && (
              <div className="w-10 h-10 rounded-sm bg-white border border-border flex items-center justify-center">
                <Image
                  src={caseStudy.logo}
                  alt={`${caseStudy.company} logo`}
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
            )}
          </div>
          {caseStudy.comingSoon && (
            <div className="absolute top-4 right-4">
              <span className="text-xs font-medium bg-primary/90 text-primary-foreground px-2.5 py-1 rounded-sm">
                Coming Soon
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="relative aspect-[16/9] bg-secondary">
          <div className="absolute top-4 left-4">
            {caseStudy.logo && (
              <div className="w-10 h-10 rounded-sm bg-white border border-border flex items-center justify-center">
                <Image
                  src={caseStudy.logo}
                  alt={`${caseStudy.company} logo`}
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
            )}
          </div>
          {caseStudy.comingSoon && (
            <div className="absolute top-4 right-4">
              <span className="text-xs font-medium bg-primary/90 text-primary-foreground px-2.5 py-1 rounded-sm">
                Coming Soon
              </span>
            </div>
          )}
        </div>
      )}
      <div className="p-6">
        <h3 className={`font-semibold text-foreground ${!caseStudy.comingSoon ? "group-hover:text-primary" : ""} transition-colors`}>
          {caseStudy.company}
        </h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
          {caseStudy.headline}
        </p>
        {caseStudy.stats.length > 0 && (
          <div className="flex items-center gap-4 mt-4">
            {caseStudy.stats.slice(0, 2).map((stat) => (
              <div key={stat.label} className="text-xs">
                <span className="font-bold text-primary">{stat.value}</span>
                <span className="text-muted-foreground ml-1">{stat.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function CaseCard({ caseStudy }: { caseStudy: CaseStudy }) {
  if (caseStudy.comingSoon) {
    return (
      <div className="group border border-border rounded-sm bg-card overflow-hidden opacity-80">
        <CaseCardInner caseStudy={caseStudy} />
      </div>
    )
  }

  return (
    <Link
      href={`/cases/${caseStudy.slug}`}
      className="group border border-border rounded-sm bg-card overflow-hidden hover:border-primary/50 transition-colors"
    >
      <CaseCardInner caseStudy={caseStudy} />
    </Link>
  )
}

export function CaseStudiesGrid() {
  const published = getPublishedCaseStudies()
  const featured = published.filter((cs) => cs.featured)
  const nonFeatured = published.filter((cs) => !cs.featured)

  return (
    <section className="pb-24 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {featured.length > 0 && (
          <div className="space-y-6">
            {featured.map((caseStudy) => (
              <FeaturedCaseCard key={caseStudy.slug} caseStudy={caseStudy} />
            ))}
          </div>
        )}

        {nonFeatured.length > 0 && (
          <div className={featured.length > 0 ? "mt-16" : ""}>
            {featured.length > 0 && (
              <div className="flex items-center gap-4 mb-8">
                <span className="text-sm font-medium text-primary uppercase tracking-wider">
                  More Case Studies
                </span>
                <div className="flex-1 border-t border-border" />
              </div>
            )}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nonFeatured.map((caseStudy) => (
                <CaseCard key={caseStudy.slug} caseStudy={caseStudy} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
