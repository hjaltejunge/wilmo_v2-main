import Image from "next/image"
import Link from "next/link"

const logos = [
  {
    name: "Viamaja",
    src: "/assets/customers/viamaja-logo.svg",
    width: 100,
    height: 32,
    href: "/cases/viamaja",
  },
  {
    name: "OLC",
    src: "/assets/customers/olc-logo.png",
    width: 100,
    height: 32,
    href: "/cases/oversized-lifting-club",
  },
  {
    name: "Planet Nusa",
    src: "/assets/customers/planet-nusa-logo-black.svg",
    width: 100,
    height: 32,
  },
  {
    name: "Casper Sobcyk",
    src: "/assets/customers/casper-sobcyk.webp",
    width: 100,
    height: 32,
  },
  {
    name: "Matchwinner",
    src: "/assets/customers/matchwinner-logo-black.avif",
    width: 100,
    height: 32,
  },
]

export function LogoCloud() {
  return (
    <section className="py-16 border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-10 uppercase tracking-wider">
          Trusted by leading e-commerce brands across Europe
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {logos.map((logo) => {
            const content = (
              <div
                className="relative opacity-60 hover:opacity-100 transition-opacity"
                style={{ width: logo.width, height: logo.height }}
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="100px"
                  className="object-contain"
                />
              </div>
            )

            if (logo.href) {
              return (
                <Link key={logo.name} href={logo.href}>
                  {content}
                </Link>
              )
            }

            return <div key={logo.name}>{content}</div>
          })}
        </div>
      </div>
    </section>
  )
}
