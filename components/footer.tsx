import Link from "next/link"

interface FooterLink {
  href: string
  label: string
  external?: boolean
}

const footerLinks: Record<string, FooterLink[]> = {
  product: [
    { href: "/product", label: "Product" },
    { href: "/channels", label: "Channels" },
    { href: "/integrations", label: "Integrations" },
    { href: "/pricing", label: "Pricing" },
  ],
  resources: [
    { href: "/demo", label: "Demo" },
    { href: "/cases", label: "Cases" },
    { href: "/academy", label: "Academy" },
    { href: "https://app.pingpuffin.com/status/index.php?s=DLNCUCcV6b", label: "Status", external: true },
  ],
  migrations: [
    { href: "/integrations/freshdesk", label: "Freshdesk" },
    { href: "/integrations/herodesk", label: "Herodesk" },
    { href: "/integrations/zendesk", label: "Zendesk" },
    { href: "/integrations/gorgias", label: "Gorgias" },
    { href: "/integrations/dixa", label: "Dixa" },
  ],
  company: [
    { href: "/about", label: "About" },
    { href: "https://careers.wilmo.ai/careers", label: "Careers", external: true },
    { href: "/contact", label: "Contact" },
    { href: "/brand", label: "Brand" },
    { href: "/press", label: "News" },
  ],
}

function FooterLinkItem({ link }: { link: FooterLink }) {
  const className = "text-sm text-muted-foreground hover:text-foreground transition-colors"

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
      </a>
    )
  }

  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1">
              <Link href="/" className="inline-block">
                <span className="text-lg font-serif font-medium tracking-tight">
                  <span className="text-primary">Wilmo</span>
                  <span className="text-foreground">.ai</span>
                </span>
              </Link>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
                AI customer support that feels human. Built for e-commerce.
              </p>
            </div>

            {/* Links Columns */}
            <div>
              <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Product</h3>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.product.map((link) => (
                  <li key={link.href + link.label}>
                    <FooterLinkItem link={link} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Resources</h3>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.resources.map((link) => (
                  <li key={link.href + link.label}>
                    <FooterLinkItem link={link} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Migrations</h3>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.migrations.map((link) => (
                  <li key={link.href + link.label}>
                    <FooterLinkItem link={link} />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">Company</h3>
              <ul className="mt-4 space-y-2.5">
                {footerLinks.company.map((link) => (
                  <li key={link.href + link.label}>
                    <FooterLinkItem link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar - more compact */}
        <div className="border-t border-border py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Wilmo. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link
                href="/privacy"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Terms
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-5">
             {/*<Link
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Twitter"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
            */}
            <a
              href="https://www.linkedin.com/company/wilmo-ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
