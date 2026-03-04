import Image from "next/image"

interface TestimonialData {
  quote: string
  author: string
  role: string
  image?: string
}

interface CaseTestimonialProps {
  data: TestimonialData
}

export function CaseTestimonial({ data }: CaseTestimonialProps) {
  const initials = data.author
    .split(" ")
    .map((n) => n[0])
    .join("")

  return (
    <section className="py-24 lg:py-32 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto border border-border rounded-sm p-8 lg:p-12 bg-card">
          <blockquote className="text-xl lg:text-2xl font-serif font-medium text-foreground leading-relaxed">
            &ldquo;{data.quote}&rdquo;
          </blockquote>
          <div className="mt-8 pt-8 border-t border-border">
            <div className="flex items-center gap-3">
              {data.image ? (
                <div className="w-12 h-12 rounded-sm overflow-hidden shrink-0">
                  <Image
                    src={data.image}
                    alt={data.author}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                  {initials}
                </div>
              )}
              <div>
                <p className="text-base font-medium text-foreground">{data.author}</p>
                <p className="text-sm text-muted-foreground">{data.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
