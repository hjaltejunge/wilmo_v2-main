"use client"

import { ArrowRight, CheckCircle2, Zap } from "lucide-react"
import { WilmoLogo } from "./wilmo-logo"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DownloadableBanner } from "./downloadable-banner"

export function DisplayAds() {
  return (
    <section className="py-12 lg:py-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-medium">Display Ads</h2>
        </div>

        <Accordion type="multiple" className="border border-border rounded-sm">
          {/* Leaderboard */}
          <AccordionItem value="leaderboard">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Leaderboard</span>
                <span className="text-muted-foreground ml-2 text-sm">728 x 90</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <DownloadableBanner filename="wilmo-ad-leaderboard" dimensions="728x90">
                <div
                  className="overflow-hidden rounded-sm border border-border"
                  style={{ width: "728px", maxWidth: "100%", aspectRatio: "728/90" }}
                >
                  <div className="w-full h-full bg-primary flex items-center justify-between px-6 relative overflow-hidden">
                    <div className="flex items-center gap-4 z-10">
                      <WilmoLogo className="w-10 h-10 shrink-0" />
                      <div>
                        <p className="text-primary-foreground font-serif font-medium">Wilmo</p>
                        <p className="text-primary-foreground/70 text-xs">AI Support for E-commerce</p>
                      </div>
                    </div>

                    <p className="text-primary-foreground font-serif text-lg hidden sm:block z-10">
                      Automate 90% of support tickets
                    </p>

                    <div className="flex items-center gap-2 px-4 py-2 rounded-sm bg-primary-foreground text-primary text-sm font-medium shrink-0 z-10">
                      <span>Try free</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </div>
              </DownloadableBanner>
            </AccordionContent>
          </AccordionItem>

          {/* Medium Rectangle */}
          <AccordionItem value="medium-rectangle">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Medium Rectangle</span>
                <span className="text-muted-foreground ml-2 text-sm">300 x 250</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="flex flex-wrap gap-6">
                <DownloadableBanner filename="wilmo-ad-medium-rectangle-primary" dimensions="300x250">
                  <div
                    className="overflow-hidden rounded-sm border border-border"
                    style={{ width: "300px", aspectRatio: "300/250" }}
                  >
                    <div className="w-full h-full bg-primary flex flex-col justify-between p-5 relative overflow-hidden">
                      <div className="flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium text-sm">wilmo.ai</span>
                      </div>

                      <div className="z-10">
                        <h4 className="text-xl font-serif font-medium text-primary-foreground leading-tight">
                          AI Support<br />
                          for E-commerce
                        </h4>
                        <p className="text-primary-foreground/70 text-sm mt-2">
                          Resolve 90% of tickets automatically
                        </p>
                      </div>

                      <div className="flex items-center gap-2 px-4 py-2 rounded-sm bg-primary-foreground text-primary text-sm font-medium w-fit z-10">
                        <span>Get started</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                <DownloadableBanner filename="wilmo-ad-medium-rectangle-light" dimensions="300x250">
                  <div
                    className="overflow-hidden rounded-sm border border-border"
                    style={{ width: "300px", aspectRatio: "300/250" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col justify-between p-5 relative overflow-hidden">
                      <div className="flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="font-medium text-sm">Wilmo</span>
                      </div>

                      <div className="z-10">
                        <p className="text-3xl font-serif font-medium text-primary">90%</p>
                        <p className="text-sm text-muted-foreground">tickets auto-resolved</p>
                        <p className="text-3xl font-serif font-medium text-primary mt-2">&lt;30s</p>
                        <p className="text-sm text-muted-foreground">response time</p>
                      </div>

                      <div className="flex items-center gap-2 text-primary text-sm font-medium z-10">
                        <span>Try free</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Wide Skyscraper */}
          <AccordionItem value="wide-skyscraper">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Wide Skyscraper</span>
                <span className="text-muted-foreground ml-2 text-sm">160 x 600</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <DownloadableBanner filename="wilmo-ad-skyscraper" dimensions="160x600">
                <div
                  className="overflow-hidden rounded-sm border border-border"
                  style={{ width: "160px", aspectRatio: "160/600" }}
                >
                  <div className="w-full h-full bg-primary flex flex-col justify-between p-4 relative overflow-hidden">
                    <div className="z-10">
                      <WilmoLogo className="w-10 h-10 mb-3" />
                      <p className="text-primary-foreground font-medium text-sm">Wilmo</p>
                    </div>

                    <div className="z-10">
                      <h4 className="text-lg font-serif font-medium text-primary-foreground leading-tight">
                        AI Customer Support
                      </h4>
                      <div className="mt-4 space-y-2">
                        {["24/7 available", "90% automated", "<30s response"].map((item, i) => (
                          <div key={i} className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-primary-foreground/70 shrink-0" />
                            <span className="text-primary-foreground/80 text-xs">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="z-10">
                      <div className="flex items-center gap-1 px-3 py-2 rounded-sm bg-primary-foreground text-primary text-xs font-medium w-full justify-center">
                        <span>Try free</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              </DownloadableBanner>
            </AccordionContent>
          </AccordionItem>

          {/* Large Rectangle */}
          <AccordionItem value="large-rectangle">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Large Rectangle</span>
                <span className="text-muted-foreground ml-2 text-sm">336 x 280</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="flex flex-wrap gap-6">
                <DownloadableBanner filename="wilmo-ad-large-rectangle-gradient" dimensions="336x280">
                  <div
                    className="overflow-hidden rounded-sm border border-border"
                    style={{ width: "336px", maxWidth: "100%", aspectRatio: "336/280" }}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-primary to-primary/80 flex flex-col justify-between p-6 relative overflow-hidden">
                      <div className="flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium">Wilmo</span>
                      </div>

                      <div className="z-10">
                        <h4 className="text-2xl font-serif font-medium text-primary-foreground leading-tight">
                          Automate your<br />
                          e-commerce support
                        </h4>
                        <p className="text-primary-foreground/70 text-sm mt-2">
                          AI agents that resolve tickets 24/7
                        </p>
                      </div>

                      <div className="flex items-center gap-2 px-4 py-2 rounded-sm bg-primary-foreground text-primary text-sm font-medium w-fit z-10">
                        <span>Book a demo</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                <DownloadableBanner filename="wilmo-ad-large-rectangle-stats" dimensions="336x280">
                  <div
                    className="overflow-hidden rounded-sm border border-border"
                    style={{ width: "336px", maxWidth: "100%", aspectRatio: "336/280" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col">
                      <div className="p-4 border-b border-border flex items-center gap-2">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="font-medium">Wilmo</span>
                      </div>

                      <div className="flex-1 grid grid-cols-2 divide-x divide-border">
                        <div className="p-4 flex flex-col justify-center items-center text-center">
                          <p className="text-2xl font-serif font-medium text-primary">90%</p>
                          <p className="text-xs text-muted-foreground mt-1">Auto-resolved</p>
                        </div>
                        <div className="p-4 flex flex-col justify-center items-center text-center">
                          <p className="text-2xl font-serif font-medium text-primary">&lt;30s</p>
                          <p className="text-xs text-muted-foreground mt-1">Response</p>
                        </div>
                      </div>

                      <div className="p-4 border-t border-border">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-sm bg-primary text-primary-foreground text-sm font-medium justify-center">
                          <span>Try free</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Billboard */}
          <AccordionItem value="billboard">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Billboard</span>
                <span className="text-muted-foreground ml-2 text-sm">970 x 250</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <DownloadableBanner filename="wilmo-ad-billboard" dimensions="970x250">
                <div
                  className="overflow-hidden rounded-sm border border-border"
                  style={{ width: "970px", maxWidth: "100%", aspectRatio: "970/250" }}
                >
                  <div className="w-full h-full bg-primary flex items-center relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-1/2 h-full bg-primary-foreground/10 transform skew-x-12 translate-x-1/4" />

                    <div className="flex items-center justify-between w-full px-8 lg:px-12 z-10">
                      <div className="flex items-center gap-6">
                        <WilmoLogo className="w-16 h-16 shrink-0" />
                        <div>
                          <p className="text-primary-foreground/60 text-sm uppercase tracking-wider">Wilmo</p>
                          <h4 className="text-2xl lg:text-3xl font-serif font-medium text-primary-foreground">
                            E-commerce support, automated
                          </h4>
                          <p className="text-primary-foreground/70 mt-1">
                            AI agents that handle refunds, shipping, and product questions 24/7
                          </p>
                        </div>
                      </div>

                      <div className="hidden md:flex items-center gap-6">
                        <div className="text-center">
                          <p className="text-3xl font-serif font-medium text-primary-foreground">90%</p>
                          <p className="text-xs text-primary-foreground/60">resolved</p>
                        </div>
                        <div className="text-center">
                          <p className="text-3xl font-serif font-medium text-primary-foreground">&lt;30s</p>
                          <p className="text-xs text-primary-foreground/60">response</p>
                        </div>
                        <div className="flex items-center gap-2 px-6 py-3 rounded-sm bg-primary-foreground text-primary font-medium shrink-0">
                          <span>Book demo</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </DownloadableBanner>
            </AccordionContent>
          </AccordionItem>

          {/* Mobile Banner */}
          <AccordionItem value="mobile-banner">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Mobile Banner</span>
                <span className="text-muted-foreground ml-2 text-sm">320 x 50</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <DownloadableBanner filename="wilmo-ad-mobile-banner" dimensions="320x50">
                <div
                  className="overflow-hidden rounded-sm border border-border"
                  style={{ width: "320px", aspectRatio: "320/50" }}
                >
                  <div className="w-full h-full bg-primary flex items-center justify-between px-3">
                    <div className="flex items-center gap-2">
                      <WilmoLogo className="w-6 h-6" />
                      <span className="text-primary-foreground font-medium text-sm">Wilmo</span>
                    </div>
                    <p className="text-primary-foreground/90 text-xs">AI Support</p>
                    <div className="flex items-center gap-1 px-2 py-1 rounded-sm bg-primary-foreground text-primary text-xs font-medium">
                      <span>Try free</span>
                    </div>
                  </div>
                </div>
              </DownloadableBanner>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}
