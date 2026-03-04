"use client"

import { Zap, ArrowRight, CheckCircle2 } from "lucide-react"
import { WilmoLogo } from "./wilmo-logo"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DownloadableBanner } from "./downloadable-banner"

// X/Twitter icon component
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

export function TwitterBanners() {
  return (
    <section className="py-12 lg:py-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center">
            <XIcon className="w-5 h-5" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-medium">X / Twitter</h2>
        </div>

        <Accordion type="multiple" className="border border-border rounded-sm">
          {/* Profile Header - Light */}
          <AccordionItem value="profile-header">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Profile Header</span>
                <span className="text-muted-foreground ml-2 text-sm">1500 x 500</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <DownloadableBanner filename="wilmo-twitter-header" dimensions="1500x500">
                <div
                  className="w-full overflow-hidden rounded-sm border border-border"
                  style={{ aspectRatio: "1500/500" }}
                >
                  <div className="w-full h-full bg-primary flex items-center justify-center relative overflow-hidden">
                    <div className="absolute left-0 top-0 w-1/3 h-full bg-primary-foreground/5 transform -skew-x-12 -translate-x-1/4" />
                    <div className="absolute right-0 bottom-0 w-1/3 h-full bg-primary-foreground/5 transform -skew-x-12 translate-x-1/4" />

                    <div className="text-center z-10">
                      <p className="text-primary-foreground/70 text-sm uppercase tracking-widest mb-2">E-commerce Support</p>
                      <h4 className="text-3xl lg:text-5xl font-serif font-medium text-primary-foreground">
                        On Autopilot
                      </h4>
                      <div className="mt-4 flex items-center justify-center gap-2">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </div>
              </DownloadableBanner>
            </AccordionContent>
          </AccordionItem>

          {/* Post Images */}
          <AccordionItem value="post-images">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Post Images</span>
                <span className="text-muted-foreground ml-2 text-sm">1200 x 675</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Post 1 - Announcement style */}
                <DownloadableBanner filename="wilmo-twitter-post-announcement" dimensions="1200x675">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1200/675" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col relative overflow-hidden">
                      <div className="absolute inset-0 opacity-[0.02]" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 1px)`,
                        backgroundSize: "24px 24px"
                      }} />

                      <div className="flex-1 flex flex-col justify-center p-8 lg:p-12 z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-primary/10 text-primary text-sm font-medium w-fit mb-4">
                          <Zap className="w-4 h-4" />
                          New Feature
                        </div>
                        <h4 className="text-2xl lg:text-4xl font-serif font-medium leading-tight">
                          Introducing<br />
                          <span className="text-primary">AI Autopilot Mode</span>
                        </h4>
                        <p className="mt-4 text-muted-foreground max-w-md">
                          Let AI handle your entire support queue.
                          Escalate only when needed.
                        </p>
                        <div className="mt-6 flex items-center gap-2 text-primary font-medium">
                          <span>Try it now</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>

                      <div className="p-6 border-t border-border flex items-center gap-3 bg-muted/30">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 2 - Bold statement (light version) */}
                <DownloadableBanner filename="wilmo-twitter-post-bold-statement" dimensions="1200x675">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1200/675" }}
                  >
                    <div className="w-full h-full bg-primary flex flex-col justify-center p-8 lg:p-12 relative overflow-hidden">
                      <div className="absolute right-0 top-0 w-1/2 h-full bg-primary-foreground/10 transform skew-x-12 translate-x-1/4" />

                      <p className="text-primary-foreground/60 text-sm uppercase tracking-widest mb-4 z-10">The truth is</p>
                      <h4 className="text-2xl lg:text-4xl font-serif font-medium text-primary-foreground leading-tight z-10">
                        Your customers don&apos;t<br />
                        want to wait.
                      </h4>
                      <p className="mt-4 text-primary-foreground/70 max-w-md z-10">
                        AI agents respond in seconds, not hours.
                      </p>

                      <div className="absolute bottom-6 right-6 flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 3 - Checklist style */}
                <DownloadableBanner filename="wilmo-twitter-post-checklist" dimensions="1200x675">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1200/675" }}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-primary to-primary/80 flex flex-col justify-center p-8 lg:p-12 relative overflow-hidden">
                      <h4 className="text-xl lg:text-2xl font-serif font-medium text-primary-foreground mb-6">
                        What Wilmo handles:
                      </h4>

                      <div className="space-y-3">
                        {[
                          "Order status & tracking",
                          "Refunds & returns",
                          "Product questions",
                          "Shipping inquiries",
                          "Account issues"
                        ].map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-primary-foreground/80 shrink-0" />
                            <span className="text-primary-foreground">{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="absolute bottom-6 right-6 flex items-center gap-2">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 4 - Comparison */}
                <DownloadableBanner filename="wilmo-twitter-post-comparison" dimensions="1200x675">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1200/675" }}
                  >
                    <div className="w-full h-full bg-background flex">
                      {/* Before */}
                      <div className="flex-1 p-6 lg:p-8 border-r border-border flex flex-col justify-center">
                        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Before Wilmo</p>
                        <div className="space-y-3 text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-destructive/20" />
                            <span>4+ hour response time</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-destructive/20" />
                            <span>Overwhelmed team</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-destructive/20" />
                            <span>Frustrated customers</span>
                          </div>
                        </div>
                      </div>

                      {/* After */}
                      <div className="flex-1 p-6 lg:p-8 flex flex-col justify-center bg-primary/5">
                        <p className="text-xs uppercase tracking-wider text-primary mb-4">After Wilmo</p>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            <span className="text-foreground">&lt;30s response time</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            <span className="text-foreground">Focused team</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-primary" />
                            <span className="text-foreground">Happy customers</span>
                          </div>
                        </div>

                        <div className="mt-6 flex items-center gap-2">
                          <WilmoLogo className="w-6 h-6" />
                          <span className="text-sm font-medium">wilmo.ai</span>
                        </div>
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
