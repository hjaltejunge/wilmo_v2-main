import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for Wilmo AI customer support platform. Read our terms and conditions for using our services.",
  keywords: ["Wilmo terms of service", "terms and conditions", "legal"],
  openGraph: {
    title: "Terms of Service | Wilmo",
    description: "Terms and conditions for using Wilmo services.",
    url: `${siteConfig.url}/terms`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Terms%20of%20Service&description=Terms%20and%20conditions%20for%20using%20Wilmo%20services&type=default`,
        width: 1200,
        height: 630,
        alt: "Wilmo Terms of Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Wilmo",
    description: "Terms and conditions for using Wilmo services.",
  },
  alternates: {
    canonical: `${siteConfig.url}/terms`,
  },
}

export default function TermsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Terms of Service", url: "/terms" },
        ]}
      />
      <Navigation />
      <main>
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Legal</span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground">
                Terms of Service
              </h1>
              <p className="mt-4 text-sm text-muted-foreground">
                Last updated: January 2026
              </p>
            </div>

            <div className="prose prose-sm max-w-none">
              <div className="space-y-8">
                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">1. Agreement to Terms</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    By accessing or using Wilmo&apos;s services, you agree to be bound by these Terms of Service.
                    If you do not agree to these terms, please do not use our services.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">2. Description of Service</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Wilmo provides an AI-powered customer support platform designed for e-commerce businesses.
                    Our services include automated customer support, integrations with e-commerce platforms,
                    and related features as described on our website.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">3. User Responsibilities</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    As a user of Wilmo, you agree to:
                  </p>
                  <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc list-inside">
                    <li>Provide accurate and complete information when creating an account</li>
                    <li>Maintain the security of your account credentials</li>
                    <li>Use the service in compliance with all applicable laws and regulations</li>
                    <li>Not misuse or attempt to circumvent the service&apos;s security features</li>
                    <li>Not use the service for any unlawful or prohibited purpose</li>
                  </ul>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">4. Intellectual Property</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    All content, features, and functionality of Wilmo&apos;s services, including but not limited to
                    text, graphics, logos, and software, are the exclusive property of Wilmo ApS and are protected
                    by international copyright, trademark, and other intellectual property laws.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">5. Limitation of Liability</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    To the maximum extent permitted by law, Wilmo ApS shall not be liable for any indirect,
                    incidental, special, consequential, or punitive damages resulting from your use of or
                    inability to use the service.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">6. Termination</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We reserve the right to terminate or suspend your account and access to our services at our
                    sole discretion, without notice, for conduct that we believe violates these Terms of Service
                    or is harmful to other users, us, or third parties, or for any other reason.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">7. Governing Law</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    These Terms of Service shall be governed by and construed in accordance with the laws of
                    Denmark, without regard to its conflict of law provisions. Any disputes arising from these
                    terms shall be subject to the exclusive jurisdiction of the courts in Copenhagen, Denmark.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">8. Changes to Terms</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We reserve the right to modify these Terms of Service at any time. We will notify users of
                    any material changes by posting the updated terms on our website. Your continued use of the
                    service after such changes constitutes your acceptance of the new terms.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">9. Contact Information</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="mt-4 text-sm text-muted-foreground leading-relaxed">
                    <p className="font-medium text-foreground">Wilmo ApS</p>
                    <p>Mj&oslash;lnerparken 32 3 th</p>
                    <p>2200 K&oslash;benhavn N</p>
                    <p>Denmark</p>
                    <p className="mt-2">CVR: DK45976262</p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
