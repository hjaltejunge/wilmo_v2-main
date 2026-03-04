"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { VideoThumbnail } from "./video-thumbnail"
import { LeadCaptureModal } from "./lead-capture-modal"

interface Testimonial {
  quote: string
  author: string
  role: string
  image: string
  logo?: string
  company?: string
}

interface DemoLandingProps {
  label?: string
  headline: string
  headlineHighlight?: string
  subheadline: string
  benefits?: string[]
  variant?: "centered" | "split"
  testimonial?: Testimonial
  thumbnailUrl?: string
}

export function DemoLanding({
  label = "Free Demo",
  headline,
  headlineHighlight,
  subheadline,
  benefits,
  variant = "centered",
  testimonial,
  thumbnailUrl,
}: DemoLandingProps) {
  const [modalOpen, setModalOpen] = useState(false)

  if (variant === "split") {
    return (
      <>
        <section className="min-h-screen flex items-center py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left - Copy */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span className="text-sm font-medium text-primary uppercase tracking-wider">
                  {label}
                </span>
                <h1 className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground text-balance">
                  {headline}
                  {headlineHighlight && (
                    <>
                      <br />
                      <span className="text-primary">{headlineHighlight}</span>
                    </>
                  )}
                </h1>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
                  {subheadline}
                </p>

                {benefits && benefits.length > 0 && (
                  <ul className="mt-8 space-y-3">
                    {benefits.map((benefit, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <span className="text-foreground">{benefit}</span>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </motion.div>

              {/* Right - Video */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <VideoThumbnail
                  onClick={() => setModalOpen(true)}
                  className="shadow-2xl shadow-primary/10"
                />
              </motion.div>
            </div>
          </div>
        </section>

        <LeadCaptureModal
          open={modalOpen}
          onOpenChange={setModalOpen}
        />
      </>
    )
  }

  return (
    <>
      <section className="min-h-screen flex items-center py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 w-full">
          {/* Centered Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              {label}
            </span>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground text-balance">
              {headline}
              {headlineHighlight && (
                <>
                  <br />
                  <span className="text-primary">{headlineHighlight}</span>
                </>
              )}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              {subheadline}
            </p>

            {benefits && benefits.length > 0 && (
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <VideoThumbnail
              onClick={() => setModalOpen(true)}
              className="shadow-2xl shadow-primary/10"
              thumbnailUrl={thumbnailUrl}
            />
          </motion.div>

          {/* Testimonial */}
          {testimonial && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12 max-w-2xl mx-auto"
            >
              <div className="p-6 lg:p-8 rounded-sm border border-border bg-card">
                <blockquote className="text-lg text-foreground leading-relaxed text-center font-medium">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center justify-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-foreground">{testimonial.author}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                  {testimonial.logo && (
                    <div className="ml-4 pl-4 border-l border-border">
                      <Image
                        src={testimonial.logo}
                        alt={testimonial.company || "Company"}
                        width={80}
                        height={24}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <LeadCaptureModal
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </>
  )
}
