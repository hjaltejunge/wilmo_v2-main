"use client"

import { CheckCircle2, ArrowRight, Users, Headphones } from "lucide-react"
import { WilmoLogo } from "./wilmo-logo"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DownloadableBanner } from "./downloadable-banner"

// Facebook icon component
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}

export function FacebookBanners() {
  return (
    <section className="py-12 lg:py-16 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-sm bg-[#1877F2]/10 flex items-center justify-center">
            <FacebookIcon className="w-5 h-5 text-[#1877F2]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-medium">Facebook</h2>
        </div>

        <Accordion type="multiple" className="border border-border rounded-sm">
          {/* Page Cover */}
          <AccordionItem value="page-cover">
            <AccordionTrigger className="px-4">
              <div>
                <span className="font-medium">Page Cover</span>
                <span className="text-muted-foreground ml-2 text-sm">820 x 312</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <DownloadableBanner filename="wilmo-facebook-cover" dimensions="820x312">
                <div
                  className="w-full overflow-hidden rounded-sm border border-border"
                  style={{ aspectRatio: "820/312" }}
                >
                  <div className="w-full h-full bg-primary flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10" style={{
                      backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                      backgroundSize: "50px 50px"
                    }} />

                    <div className="text-center z-10">
                      <h4 className="text-2xl lg:text-4xl font-serif font-medium text-primary-foreground">
                        Ecommerce Support on{" "}
                        <span className="border-b-2 border-primary-foreground/50">Autopilot</span>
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
                <span className="text-muted-foreground ml-2 text-sm">1200 x 630</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Post 1 - Feature highlight */}
                <DownloadableBanner filename="wilmo-facebook-post-support" dimensions="1200x630">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1200/630" }}
                  >
                    <div className="w-full h-full bg-background flex relative overflow-hidden">
                      <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
                        <div className="w-12 h-12 rounded-sm bg-primary/10 flex items-center justify-center mb-4">
                          <Headphones className="w-6 h-6 text-primary" />
                        </div>
                        <h4 className="text-2xl lg:text-3xl font-serif font-medium leading-tight">
                          Support that<br />
                          <span className="text-primary">never sleeps</span>
                        </h4>
                        <p className="mt-4 text-muted-foreground">
                          AI agents handling your tickets 24/7/365
                        </p>
                        <div className="mt-6 flex items-center gap-2 text-primary font-medium">
                          <span>Learn more</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>

                      <div className="hidden md:flex flex-1 items-center justify-center bg-primary/5">
                        <div className="text-center">
                          <p className="text-5xl font-serif font-medium text-primary">90%</p>
                          <p className="text-sm text-muted-foreground mt-2">Auto-resolved</p>
                        </div>
                      </div>

                      <div className="absolute bottom-6 left-6 flex items-center gap-2">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 2 - Value prop */}
                <DownloadableBanner filename="wilmo-facebook-post-value-prop" dimensions="1200x630">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1200/630" }}
                  >
                    <div className="w-full h-full bg-primary flex flex-col justify-center p-8 lg:p-12 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-foreground/5 transform skew-x-12 translate-x-1/4" />

                      <div className="z-10">
                        <p className="text-primary-foreground/70 text-sm uppercase tracking-widest mb-4">
                          Why Wilmo?
                        </p>
                        <h4 className="text-2xl lg:text-3xl font-serif font-medium text-primary-foreground leading-tight">
                          Scale support without<br />
                          scaling headcount
                        </h4>

                        <div className="mt-6 flex flex-wrap gap-3">
                          {["Instant responses", "Always on", "Smart escalation"].map((item, i) => (
                            <div key={i} className="flex items-center gap-2 px-3 py-1 rounded-sm bg-primary-foreground/20">
                              <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                              <span className="text-primary-foreground text-sm">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="absolute bottom-6 right-6 flex items-center gap-2 z-10">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="text-primary-foreground font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 3 - Social proof */}
                <DownloadableBanner filename="wilmo-facebook-post-testimonial" dimensions="1200x630">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1200/630" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col justify-center p-8 lg:p-12 relative overflow-hidden">
                      {/* Gradient overlay for consistent download rendering */}
                      <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-transparent" />
                      <div className="flex items-center gap-2 mb-4">
                        <Users className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-primary uppercase tracking-wider">Customer Story</span>
                      </div>

                      <p className="text-xl lg:text-2xl font-serif leading-relaxed max-w-lg">
                        &ldquo;We cut support costs by <span className="text-primary font-medium">60%</span> while improving customer satisfaction. Wilmo changed everything.&rdquo;
                      </p>

                      <div className="mt-6 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-sm bg-muted flex items-center justify-center font-serif font-medium">
                          VM
                        </div>
                        <div>
                          <p className="font-medium">Viamaja</p>
                          <p className="text-sm text-muted-foreground">E-commerce Brand</p>
                        </div>
                      </div>

                      <div className="absolute bottom-6 right-6 flex items-center gap-2">
                        <WilmoLogo className="w-8 h-8" />
                        <span className="font-medium">wilmo.ai</span>
                      </div>
                    </div>
                  </div>
                </DownloadableBanner>

                {/* Post 4 - CTA focused (light version) */}
                <DownloadableBanner filename="wilmo-facebook-post-cta" dimensions="1200x630">
                  <div
                    className="w-full overflow-hidden rounded-sm border border-border"
                    style={{ aspectRatio: "1200/630" }}
                  >
                    <div className="w-full h-full bg-background flex flex-col justify-center items-center p-8 lg:p-12 relative overflow-hidden">
                      <div className="absolute inset-0 opacity-[0.03]" style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 1px)`,
                        backgroundSize: "24px 24px"
                      }} />

                      <WilmoLogo className="w-16 h-16 mb-6 z-10" />

                      <h4 className="text-2xl lg:text-3xl font-serif font-medium text-center leading-tight z-10">
                        Ready to automate<br />
                        your support?
                      </h4>

                      <div className="mt-6 flex items-center gap-3 px-6 py-3 rounded-sm bg-primary text-primary-foreground font-medium z-10">
                        <span>Book a demo</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>

                      <p className="mt-4 text-muted-foreground text-sm z-10">wilmo.ai</p>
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
