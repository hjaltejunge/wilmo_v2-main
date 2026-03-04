"use client"

import { Zap, MessageSquare, ArrowRight, CheckCircle2, Clock, TrendingUp, ShoppingBag } from "lucide-react"
import { WilmoLogo } from "./wilmo-logo"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DownloadableBanner } from "./downloadable-banner"

// Instagram icon component
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
}

export function InstagramBanners() {
  return (
    <section className="py-12 lg:py-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center">
            <InstagramIcon className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-medium">Instagram</h2>
        </div>

        <Accordion type="multiple" className="border border-border rounded-sm">
          {/* Square Posts */}
          <AccordionItem value="square-posts">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Square Posts</span>
                <span className="text-muted-foreground ml-2 text-sm">1080 x 1080</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Post 1 - Hero statement */}
                <DownloadableBanner filename="wilmo-instagram-post-mission" dimensions="1080x1080">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1/1" }}
                  >
                    <div className="w-full h-full bg-primary flex flex-col justify-center items-center p-8 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1/3 bg-primary-foreground/5" />
                      <div className="absolute bottom-0 right-0 w-2/3 h-1/3 bg-primary-foreground/5 transform skew-y-6" />

                      <div className="text-center z-10">
                        <p className="text-primary-foreground/70 text-sm uppercase tracking-widest mb-4">By 2030</p>
                        <h4 className="text-2xl sm:text-3xl font-serif font-medium text-primary-foreground leading-tight">
                          No humans should<br />
                          work in customer<br />
                          support.
                        </h4>
                        <p className="text-primary-foreground/70 text-sm mt-4">We&apos;re building that future.</p>
                      </div>

                      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 2 - Stats */}
                <DownloadableBanner filename="wilmo-instagram-post-stats" dimensions="1080x1080">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1/1" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col">
                      <div className="p-6 border-b border-border">
                        <div className="flex items-center gap-3">
                          <WilmoLogo className="w-10 h-10" />
                          <div>
                            <p className="font-serif font-medium">Wilmo</p>
                            <p className="text-xs text-muted-foreground">wilmo.ai</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-2 divide-x divide-y divide-border">
                        <div className="p-6 flex flex-col justify-center items-center text-center">
                          <Clock className="w-6 h-6 text-primary mb-2" />
                          <p className="text-2xl font-serif font-medium text-primary">&lt;30s</p>
                          <p className="text-xs text-muted-foreground mt-1">Response</p>
                        </div>
                        <div className="p-6 flex flex-col justify-center items-center text-center">
                          <TrendingUp className="w-6 h-6 text-primary mb-2" />
                          <p className="text-2xl font-serif font-medium text-primary">90%</p>
                          <p className="text-xs text-muted-foreground mt-1">Resolved</p>
                        </div>
                        <div className="p-6 flex flex-col justify-center items-center text-center">
                          <Zap className="w-6 h-6 text-primary mb-2" />
                          <p className="text-2xl font-serif font-medium text-primary">24/7</p>
                          <p className="text-xs text-muted-foreground mt-1">Available</p>
                        </div>
                        <div className="p-6 flex flex-col justify-center items-center text-center">
                          <Zap className="w-6 h-6 text-primary mb-2" />
                          <p className="text-2xl font-serif font-medium text-primary">4.8</p>
                          <p className="text-xs text-muted-foreground mt-1">CSAT</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 3 - Feature (light version) */}
                <DownloadableBanner filename="wilmo-instagram-post-feature" dimensions="1080x1080">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1/1" }}
                  >
                    <div className="w-full h-full bg-primary flex flex-col justify-center p-8 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary-foreground/10 transform rotate-45 translate-x-1/4 -translate-y-1/4" />

                      <div className="z-10">
                        <div className="w-12 h-12 rounded-sm bg-primary-foreground flex items-center justify-center mb-6">
                          <MessageSquare className="w-6 h-6 text-primary" />
                        </div>

                        <h4 className="text-2xl font-serif font-medium text-primary-foreground leading-tight">
                          One inbox.<br />
                          Every channel.
                        </h4>
                        <p className="mt-4 text-primary-foreground/70">
                          Email, chat, social, SMS.<br />
                          All in one place.
                        </p>
                      </div>

                      <div className="absolute bottom-6 left-6 flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 4 - Quote */}
                <DownloadableBanner filename="wilmo-instagram-post-quote" dimensions="1080x1080">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1/1" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col justify-center p-8 relative overflow-hidden">
                      {/* Gradient overlay for consistent download rendering */}
                      <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-transparent" />
                      <div className="absolute top-6 right-6 w-16 h-16 text-primary/10">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                        </svg>
                      </div>

                      <p className="text-lg font-serif leading-relaxed z-10">
                        &ldquo;Our support team went from drowning to thriving. Wilmo handles the repetitive stuff.&rdquo;
                      </p>

                      <div className="mt-6 flex items-center gap-3 z-10">
                        <div className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center font-serif font-medium">
                          VM
                        </div>
                        <div>
                          <p className="font-medium text-sm">Viamaja</p>
                          <p className="text-xs text-muted-foreground">E-commerce Brand</p>
                        </div>
                      </div>

                      <div className="absolute bottom-6 right-6 flex items-center gap-2 z-10">
                        <WilmoLogo className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 5 - Problem/Solution */}
                <DownloadableBanner filename="wilmo-instagram-post-problem-solution" dimensions="1080x1080">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1/1" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col">
                      <div className="flex-1 p-6 flex flex-col justify-center border-b border-border">
                        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">The Problem</p>
                        <p className="text-lg font-medium line-through decoration-destructive/50">
                          Hiring more support agents
                        </p>
                      </div>
                      <div className="flex-1 p-6 flex flex-col justify-center bg-primary/5">
                        <p className="text-xs uppercase tracking-wider text-primary mb-2">The Solution</p>
                        <p className="text-lg font-medium">
                          AI that scales instantly
                        </p>
                        <div className="mt-4 flex items-center gap-2">
                          <WilmoLogo className="w-8 h-8" />
                          <span className="font-medium">wilmo.ai</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 6 - E-commerce focused */}
                <DownloadableBanner filename="wilmo-instagram-post-ecommerce" dimensions="1080x1080">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1/1" }}
                  >
                    <div className="w-full h-full bg-primary flex flex-col justify-center items-center p-8 relative overflow-hidden">
                      <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                        backgroundSize: "20px 20px"
                      }} />

                      <div className="w-16 h-16 rounded-sm bg-primary-foreground flex items-center justify-center mb-6 z-10">
                        <ShoppingBag className="w-8 h-8 text-primary" />
                      </div>

                      <h4 className="text-xl font-serif font-medium text-primary-foreground text-center leading-tight z-10">
                        Built for<br />E-commerce
                      </h4>
                      <p className="mt-4 text-primary-foreground/70 text-sm text-center z-10">
                        Shopify, WooCommerce,<br />
                        and more.
                      </p>

                      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-2 z-10">
                        <span className="text-primary-foreground font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Stories */}
          <AccordionItem value="stories">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Stories</span>
                <span className="text-muted-foreground ml-2 text-sm">1080 x 1920</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="flex gap-6 overflow-x-auto pb-4">
                {/* Story 1 */}
                <DownloadableBanner filename="wilmo-instagram-story-automation" dimensions="1080x1920">
                  <div
                    className="shrink-0 w-64 overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "9/16" }}
                  >
                    <div className="w-full h-full bg-primary flex flex-col justify-between p-6 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-primary-foreground/10 to-transparent" />

                      <div className="flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium text-sm">wilmo.ai</span>
                      </div>

                      <div className="text-center z-10">
                        <p className="text-primary-foreground/70 text-xs uppercase tracking-widest mb-3">
                          Support Automation
                        </p>
                        <h4 className="text-2xl font-serif font-medium text-primary-foreground leading-tight">
                          Resolve tickets<br />
                          while you sleep
                        </h4>
                      </div>

                      <div className="flex items-center justify-center gap-2 z-10">
                        <span className="text-primary-foreground/80 text-sm">Swipe up</span>
                        <ArrowRight className="w-4 h-4 text-primary-foreground/80 rotate-90" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Story 2 - Stats (light version) */}
                <DownloadableBanner filename="wilmo-instagram-story-stats" dimensions="1080x1920">
                  <div
                    className="shrink-0 w-64 overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "9/16" }}
                  >
                    <div className="w-full h-full bg-gradient-to-b from-primary via-primary/90 to-primary/80 flex flex-col justify-between p-6 relative overflow-hidden">
                      <div className="flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium text-sm">wilmo.ai</span>
                      </div>

                      <div className="space-y-6 z-10">
                        <div className="text-center">
                          <p className="text-6xl font-serif font-medium text-primary-foreground">90%</p>
                          <p className="text-primary-foreground/70 text-sm mt-2">tickets auto-resolved</p>
                        </div>
                        <div className="text-center">
                          <p className="text-6xl font-serif font-medium text-primary-foreground">&lt;30s</p>
                          <p className="text-primary-foreground/70 text-sm mt-2">average response</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-center gap-2 z-10">
                        <span className="text-primary-foreground/80 text-sm">Learn more</span>
                        <ArrowRight className="w-4 h-4 text-primary-foreground/80 rotate-90" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Story 3 */}
                <DownloadableBanner filename="wilmo-instagram-story-features" dimensions="1080x1920">
                  <div
                    className="shrink-0 w-64 overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "9/16" }}
                  >
                    <div className="w-full h-full bg-gradient-to-b from-primary via-primary/90 to-primary/80 flex flex-col justify-between p-6 relative overflow-hidden">
                      <div className="flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium text-sm">wilmo.ai</span>
                      </div>

                      <div className="space-y-4 z-10">
                        <h4 className="text-xl font-serif font-medium text-primary-foreground">
                          What we handle:
                        </h4>
                        {[
                          "Order tracking",
                          "Refunds",
                          "Product questions",
                          "Shipping issues",
                          "Account help"
                        ].map((item, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary-foreground/80" />
                            <span className="text-primary-foreground text-sm">{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-center gap-2 z-10">
                        <span className="text-primary-foreground/80 text-sm">Try free</span>
                        <ArrowRight className="w-4 h-4 text-primary-foreground/80 rotate-90" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
