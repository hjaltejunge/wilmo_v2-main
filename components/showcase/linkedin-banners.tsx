"use client"

import { Linkedin, Zap, MessageSquare, ArrowRight, Clock, TrendingUp } from "lucide-react"
import { WilmoLogo } from "./wilmo-logo"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DownloadableBanner } from "./downloadable-banner"

export function LinkedInBanners() {
  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-sm bg-[#0077B5]/10 flex items-center justify-center">
            <Linkedin className="w-5 h-5 text-[#0077B5]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-medium">LinkedIn</h2>
        </div>

        <Accordion type="multiple" className="border border-border rounded-sm">
          {/* Company Banner */}
          <AccordionItem value="company-banner">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Company Banner</span>
                <span className="text-muted-foreground ml-2 text-sm">1128 x 191</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <DownloadableBanner filename="wilmo-linkedin-company-banner" dimensions="1128 x 191">
                <div
                  className="w-full"
                  style={{ aspectRatio: "1128/191" }}
                >
                  <div className="w-full h-full bg-background flex items-center justify-between px-8 lg:px-16 relative overflow-hidden">
                    {/* Gradient overlay - uses solid positioned elements for consistent download rendering */}
                    <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-primary/5 to-transparent" />
                    <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-primary/10 to-transparent" />
                    <div className="absolute inset-0 opacity-[0.03]" style={{
                      backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                      backgroundSize: "40px 40px"
                    }} />

                    <div className="flex items-center gap-4 z-10">
                      <WilmoLogo className="w-12 h-12 lg:w-16 lg:h-16" />
                      <div>
                        <h4 className="text-xl lg:text-2xl font-serif font-medium">Wilmo</h4>
                        <p className="text-sm text-muted-foreground">AI Customer Support for E-commerce</p>
                      </div>
                    </div>

                    <div className="hidden md:flex items-center gap-6 z-10">
                      <div className="text-right">
                        <p className="text-2xl lg:text-3xl font-serif font-medium text-primary">24/7</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Automation</p>
                      </div>
                      <div className="w-px h-12 bg-border" />
                      <div className="text-right">
                        <p className="text-2xl lg:text-3xl font-serif font-medium text-primary">90%</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Resolution</p>
                      </div>
                    </div>
                  </div>
                </div>
              </DownloadableBanner>
            </AccordionContent>
          </AccordionItem>

          {/* Personal Banner */}
          <AccordionItem value="personal-banner">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Personal Banner</span>
                <span className="text-muted-foreground ml-2 text-sm">1584 x 396</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <DownloadableBanner filename="wilmo-linkedin-personal-banner" dimensions="1584 x 396">
                <div
                  className="w-full"
                  style={{ aspectRatio: "1584/396" }}
                >
                  <div className="w-full h-full bg-gradient-to-br from-primary via-primary/90 to-primary/80 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-foreground/5 transform skew-x-12" />
                    <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-primary-foreground/5 transform -skew-x-12" />

                    <div className="text-center z-10 px-4">
                      <p className="text-primary-foreground/80 text-sm uppercase tracking-widest mb-2">The Future of</p>
                      <h4 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium text-primary-foreground">
                        Customer Support
                      </h4>
                      <p className="text-primary-foreground/80 text-sm uppercase tracking-widest mt-2">is Autonomous</p>
                      <div className="mt-6 flex items-center justify-center gap-2">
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
                <span className="text-muted-foreground ml-2 text-sm">1200 x 627</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Post 1 - Stats focused */}
                <DownloadableBanner filename="wilmo-linkedin-post-stop-hiring" dimensions="1200 x 627">
                  <div
                    className="w-full"
                    style={{ aspectRatio: "1200/627" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col relative overflow-hidden">
                      <div className="absolute inset-0 opacity-[0.02]" style={{
                        backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                        backgroundSize: "30px 30px"
                      }} />

                      <div className="flex-1 flex flex-col justify-center p-8 lg:p-12 z-10">
                        <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">
                          E-commerce Support
                        </p>
                        <h4 className="text-2xl lg:text-4xl font-serif font-medium leading-tight">
                          Stop Hiring.<br />
                          <span className="text-primary">Start Automating.</span>
                        </h4>
                        <p className="mt-4 text-muted-foreground max-w-md">
                          AI agents that resolve refunds, shipping questions, and product inquiries 24/7.
                        </p>
                      </div>

                      <div className="border-t border-border p-6 lg:p-8 flex items-center justify-between bg-muted/30">
                        <div className="flex items-center gap-3">
                          <WilmoLogo className="w-10 h-10" />
                          <div>
                            <p className="font-medium">Wilmo</p>
                            <p className="text-xs text-muted-foreground">wilmo.ai</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-primary font-medium">
                          <span>Learn more</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 2 - Feature focused */}
                <DownloadableBanner filename="wilmo-linkedin-post-never-sleeps" dimensions="1200 x 627">
                  <div
                    className="w-full"
                    style={{ aspectRatio: "1200/627" }}
                  >
                    <div className="w-full h-full bg-primary flex flex-col relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-2/3 h-full bg-primary-foreground/5 transform skew-x-12 translate-x-1/4" />

                      <div className="flex-1 flex flex-col justify-center p-8 lg:p-12 z-10">
                        <div className="flex gap-2 mb-4">
                          <div className="px-3 py-1 rounded-sm bg-primary-foreground/20 text-primary-foreground text-xs font-medium">
                            AI-Powered
                          </div>
                          <div className="px-3 py-1 rounded-sm bg-primary-foreground/20 text-primary-foreground text-xs font-medium">
                            24/7
                          </div>
                        </div>
                        <h4 className="text-2xl lg:text-4xl font-serif font-medium text-primary-foreground leading-tight">
                          Your Support Team<br />
                          Never Sleeps
                        </h4>
                        <div className="mt-6 grid grid-cols-3 gap-4 max-w-md">
                          <div className="text-center">
                            <Zap className="w-6 h-6 text-primary-foreground/80 mx-auto mb-2" />
                            <p className="text-xs text-primary-foreground/80">Instant</p>
                          </div>
                          <div className="text-center">
                            <MessageSquare className="w-6 h-6 text-primary-foreground/80 mx-auto mb-2" />
                            <p className="text-xs text-primary-foreground/80">Omnichannel</p>
                          </div>
                          <div className="text-center">
                            <Zap className="w-6 h-6 text-primary-foreground/80 mx-auto mb-2" />
                            <p className="text-xs text-primary-foreground/80">Smart</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 lg:p-8 flex items-center justify-between bg-primary-foreground/10">
                        <div className="flex items-center gap-3">
                          <WilmoLogo className="w-10 h-10" />
                          <span className="text-primary-foreground font-medium">wilmo.ai</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 3 - Testimonial style */}
                <DownloadableBanner filename="wilmo-linkedin-post-testimonial" dimensions="1200 x 627">
                  <div
                    className="w-full"
                    style={{ aspectRatio: "1200/627" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col justify-center p-8 lg:p-12 relative overflow-hidden">
                      {/* Gradient overlay for consistent download rendering */}
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-muted/50" />
                      <div className="absolute top-6 right-6 w-20 h-20 text-primary/10">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                        </svg>
                      </div>

                      <p className="text-xl lg:text-2xl font-serif text-foreground leading-relaxed max-w-lg z-10">
                        &ldquo;Wilmo resolved <span className="text-primary font-medium">87%</span> of our support tickets automatically. Our team now focuses on what matters.&rdquo;
                      </p>

                      <div className="mt-8 flex items-center gap-4 z-10">
                        <div className="w-12 h-12 rounded-sm bg-muted flex items-center justify-center text-lg font-serif font-medium">
                          VM
                        </div>
                        <div>
                          <p className="font-medium">Viamaja</p>
                          <p className="text-sm text-muted-foreground">E-commerce Brand</p>
                        </div>
                      </div>

                      <div className="absolute bottom-6 right-6 flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-sm font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 4 - Stats grid */}
                <DownloadableBanner filename="wilmo-linkedin-post-stats" dimensions="1200 x 627">
                  <div
                    className="w-full"
                    style={{ aspectRatio: "1200/627" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col">
                      <div className="p-6 lg:p-8 border-b border-border">
                        <div className="flex items-center gap-3">
                          <WilmoLogo className="w-10 h-10" />
                          <div>
                            <p className="font-serif font-medium text-lg">Wilmo Results</p>
                            <p className="text-xs text-muted-foreground">Real customer outcomes</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-2 divide-x divide-y divide-border">
                        <div className="p-6 lg:p-8 flex flex-col justify-center">
                          <Clock className="w-6 h-6 text-primary mb-2" />
                          <p className="text-3xl lg:text-4xl font-serif font-medium text-primary">&lt;30s</p>
                          <p className="text-sm text-muted-foreground mt-1">Response Time</p>
                        </div>
                        <div className="p-6 lg:p-8 flex flex-col justify-center">
                          <TrendingUp className="w-6 h-6 text-primary mb-2" />
                          <p className="text-3xl lg:text-4xl font-serif font-medium text-primary">90%</p>
                          <p className="text-sm text-muted-foreground mt-1">Auto-resolved</p>
                        </div>
                        <div className="p-6 lg:p-8 flex flex-col justify-center">
                          <Zap className="w-6 h-6 text-primary mb-2" />
                          <p className="text-3xl lg:text-4xl font-serif font-medium text-primary">24/7</p>
                          <p className="text-sm text-muted-foreground mt-1">Availability</p>
                        </div>
                        <div className="p-6 lg:p-8 flex flex-col justify-center">
                          <Zap className="w-6 h-6 text-primary mb-2" />
                          <p className="text-3xl lg:text-4xl font-serif font-medium text-primary">4.8</p>
                          <p className="text-sm text-muted-foreground mt-1">CSAT Score</p>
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
