import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { BreadcrumbSchema } from "@/components/seo/structured-data"
import { siteConfig } from "@/lib/seo-config"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Wilmo AI customer support platform. Learn how we collect, use, and protect your data.",
  keywords: ["Wilmo privacy policy", "data protection", "GDPR compliance", "privacy"],
  openGraph: {
    title: "Privacy Policy | Wilmo",
    description: "How Wilmo collects, uses, and protects your data.",
    url: `${siteConfig.url}/privacy`,
    images: [
      {
        url: `${siteConfig.url}/api/og?title=Privacy%20Policy&description=How%20Wilmo%20collects%2C%20uses%2C%20and%20protects%20your%20data&type=default`,
        width: 1200,
        height: 630,
        alt: "Wilmo Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Wilmo",
    description: "How Wilmo collects, uses, and protects your data.",
  },
  alternates: {
    canonical: `${siteConfig.url}/privacy`,
  },
}

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Privacy Policy", url: "/privacy" },
        ]}
      />
      <Navigation />
      <main>
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Legal</span>
              <h1 className="mt-4 text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground">
                Privacy Policy
              </h1>
              <p className="mt-4 text-sm text-muted-foreground">
                Last updated: January 2026
              </p>
            </div>

            <div className="prose prose-sm max-w-none">
              <div className="space-y-8">
                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">1. Introduction</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Wilmo ApS (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy.
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information
                    when you use our AI-powered customer support platform.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">2. Information We Collect</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    We may collect the following types of information:
                  </p>
                  <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc list-inside">
                    <li><span className="font-medium text-foreground">Account Information:</span> Name, email address, company name, and contact details</li>
                    <li><span className="font-medium text-foreground">Usage Data:</span> Information about how you interact with our services</li>
                    <li><span className="font-medium text-foreground">Customer Support Data:</span> Messages and interactions processed through our platform</li>
                    <li><span className="font-medium text-foreground">Technical Data:</span> IP address, browser type, device information, and cookies</li>
                  </ul>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">3. How We Use Your Information</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    We use the collected information for:
                  </p>
                  <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc list-inside">
                    <li>Providing and maintaining our services</li>
                    <li>Processing your requests and transactions</li>
                    <li>Improving and personalizing our services</li>
                    <li>Communicating with you about updates and support</li>
                    <li>Ensuring the security and integrity of our platform</li>
                    <li>Complying with legal obligations</li>
                  </ul>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">4. Data Sharing and Disclosure</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    We do not sell your personal information. We may share your information with:
                  </p>
                  <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc list-inside">
                    <li><span className="font-medium text-foreground">Service Providers:</span> Third parties that help us operate our services</li>
                    <li><span className="font-medium text-foreground">Legal Requirements:</span> When required by law or to protect our rights</li>
                    <li><span className="font-medium text-foreground">Business Transfers:</span> In connection with a merger, acquisition, or sale of assets</li>
                  </ul>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">5. Data Security</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We implement appropriate technical and organizational measures to protect your personal
                    information against unauthorized access, alteration, disclosure, or destruction. However,
                    no method of transmission over the Internet or electronic storage is 100% secure.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">6. Data Retention</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We retain your personal information only for as long as necessary to fulfill the purposes
                    for which it was collected, including to satisfy legal, accounting, or reporting requirements.
                    When data is no longer needed, we will securely delete or anonymize it.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">7. Your Rights (GDPR)</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    Under the General Data Protection Regulation (GDPR), you have the following rights:
                  </p>
                  <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc list-inside">
                    <li><span className="font-medium text-foreground">Right of Access:</span> Request a copy of your personal data</li>
                    <li><span className="font-medium text-foreground">Right to Rectification:</span> Request correction of inaccurate data</li>
                    <li><span className="font-medium text-foreground">Right to Erasure:</span> Request deletion of your personal data</li>
                    <li><span className="font-medium text-foreground">Right to Restrict Processing:</span> Request limitation of data processing</li>
                    <li><span className="font-medium text-foreground">Right to Data Portability:</span> Receive your data in a structured format</li>
                    <li><span className="font-medium text-foreground">Right to Object:</span> Object to processing of your personal data</li>
                  </ul>
                  <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                    To exercise any of these rights, please contact us using the information below.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">8. Cookies</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We use cookies and similar tracking technologies to enhance your experience on our platform.
                    You can control cookie preferences through your browser settings. Essential cookies are
                    required for the basic functionality of our services.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">9. Changes to This Policy</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We may update this Privacy Policy from time to time. We will notify you of any material
                    changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                  </p>
                </section>

                <section className="p-6 lg:p-8 bg-card border border-border rounded-sm">
                  <h2 className="text-lg font-semibold text-foreground mb-4">10. Contact Us</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    If you have any questions about this Privacy Policy or our data practices, please contact us:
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
