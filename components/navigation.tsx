"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavLink {
  href: string
  label: string
  disabled?: boolean
}

const navLinks: NavLink[] = [
  { href: "/product", label: "Product" },
  { href: "/channels", label: "Channels" },
  { href: "/integrations", label: "Integrations" },
  { href: "/cases", label: "Cases" },
  { href: "/academy", label: "Academy" },
  { href: "/pricing", label: "Pricing" },
  { href: "/demo", label: "Demo" },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-serif font-medium tracking-tight">
              <span className="text-primary">Wilmo</span>
              <span className="text-foreground">.ai</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-0.5">
            {navLinks.map((link) =>
              link.disabled ? (
                <span
                  key={link.href}
                  className="px-3 py-1.5 text-sm font-medium text-muted-foreground/50 cursor-not-allowed"
                >
                  {link.label}
                </span>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex md:items-center md:gap-2">
            <a
              href="https://app.wilmo.ai/login"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Log in
            </a>
            <a href="https://app.wilmo.ai/signup" target="_blank" rel="noopener noreferrer">
              <Button size="sm" className="gap-1.5">
                Get Started
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden rounded p-1.5 text-muted-foreground hover:bg-secondary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border animate-fade-up">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) =>
                link.disabled ? (
                  <span
                    key={link.href}
                    className="px-3 py-2.5 text-sm font-medium text-muted-foreground/50 cursor-not-allowed"
                  >
                    {link.label}
                  </span>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
                <a
                  href="https://app.wilmo.ai/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Log in
                </a>
                <a href="https://app.wilmo.ai/signup" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full gap-1.5">
                    Get Started
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
