"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ChevronDown,
  ChevronRight,
  Mail,
  Search,
  Settings,
  Star,
  Zap,
  Shield,
  Globe,
  Copy,
  Check,
  ArrowRight,
  Package,
} from "lucide-react"

// UI Components
import { Button } from "@/components/ui/button"
import { LightningIcon } from "@/components/ui/lightning-icon"
import { AutopilotBadge } from "@/components/ui/autopilot-badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Spinner } from "@/components/ui/spinner"
import { Empty, EmptyMedia, EmptyTitle, EmptyDescription } from "@/components/ui/empty"

// Pattern Components
import { SectionHeader } from "@/components/patterns/section-header"
import { FeatureGrid } from "@/components/patterns/feature-grid"
import { PrimaryCTA } from "@/components/patterns/primary-cta"

import { cn } from "@/lib/utils"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

// Demo components for the Demo Views tab
import { ChatDemo, EmailDemo } from "@/components/demo"
import {
  OrderEventCard,
  CustomerEventCard,
  TrackingEventCard,
  TicketEventCard,
  GenericEventCard,
  ShopifyIcon,
  WilmoIcon,
} from "@/components/demo/event-cards"
import {
  BrowserChrome,
  GreenThinkingIndicator,
  ActivityTimelineItem,
  CustomerBubble,
  AgentBubble,
  DraftEmailComposer,
  DraftChatComposer,
  ApprovalCard,
  // Step Cards
  SimpleStepCard,
  TrackingStepCard,
  OrderStepCard,
  CustomerStepCard,
  RefundStepCard,
  CancellationStepCard,
  ReturnStepCard,
  GenericStepCard,
} from "@/components/demo/shared"
import type { EventData } from "@/components/demo/types"
import {
  OrderTrackingDemo,
  ReturnDemo,
  RefundDemo,
  ProductQuestionsDemo,
  CancellationDemo,
  HandoverDemo,
  MultilingualDemo,
  OrderEditDemo,
  InStockDemo,
} from "@/components/demo/scenarios"

// Collapsible Section Component
function ShowcaseSection({
  title,
  description,
  children,
  defaultOpen = false,
}: {
  title: string
  description: string
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  return (
    <div className="border border-border rounded-sm overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-card hover:bg-secondary/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          {isOpen ? (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          )}
          <div className="text-left">
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        <Badge variant="outline" className="hidden sm:inline-flex">
          {isOpen ? "Collapse" : "Expand"}
        </Badge>
      </button>
      {isOpen && (
        <div className="border-t border-border p-6 bg-background">
          {children}
        </div>
      )}
    </div>
  )
}

// Code Block Component
function CodeBlock({ code, language = "tsx" }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative mt-4 rounded-sm border border-border bg-muted/30 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/50">
        <span className="text-xs font-medium text-muted-foreground">{language}</span>
        <button
          onClick={handleCopy}
          className="p-1 hover:bg-secondary rounded-sm transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm">
        <code className="text-muted-foreground">{code}</code>
      </pre>
    </div>
  )
}

// Component Preview Wrapper
function ComponentPreview({
  title,
  children,
  code,
}: {
  title: string
  children: React.ReactNode
  code: string
}) {
  return (
    <div className="space-y-4">
      <h4 className="text-sm font-medium text-foreground">{title}</h4>
      <div className="p-6 border border-border rounded-sm bg-card">
        {children}
      </div>
      <CodeBlock code={code} />
    </div>
  )
}

// Section Item for the Sections tab
function SectionItem({
  name,
  path,
  description,
  patterns,
}: {
  name: string
  path: string
  description: string
  patterns?: string[]
}) {
  return (
    <div className="py-4 border-b border-border last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-foreground">{name}</h4>
            <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
              {path}
            </code>
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
          {patterns && patterns.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {patterns.map((pattern) => (
                <Badge key={pattern} variant="secondary" className="text-xs">
                  {pattern}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// Page sections data
const pagesSections = [
  {
    page: "Home",
    route: "/",
    description: "Main landing page with hero, features, and case study preview",
    sections: [
      {
        name: "HeroSection",
        path: "components/home/hero-section.tsx",
        description: "Main hero with headline, description, CTA buttons, and animated chat demo",
        patterns: ["Button", "Custom Animation"],
      },
      {
        name: "LogoCloud",
        path: "components/home/logo-cloud.tsx",
        description: "Trusted by logos section showing customer/partner logos",
        patterns: ["SectionHeader"],
      },
      {
        name: "ProblemSection",
        path: "components/home/problem-section.tsx",
        description: "Problem/solution section explaining customer pain points",
        patterns: ["SectionHeader", "FeatureGrid"],
      },
      {
        name: "FeaturesSection",
        path: "components/home/features-section.tsx",
        description: "Key features grid with icons and descriptions",
        patterns: ["SectionHeader", "FeatureGrid"],
      },
      {
        name: "HowItWorks",
        path: "components/home/how-it-works.tsx",
        description: "Step-by-step explanation of how the product works",
        patterns: ["SectionHeader", "Custom Steps Layout"],
      },
      {
        name: "ViamajaCaseStudy",
        path: "components/home/viamaja-case-study.tsx",
        description: "Featured case study preview with key results",
        patterns: ["SectionHeader", "Button"],
      },
      {
        name: "BookDemoCTA",
        path: "components/features/book-demo-cta.tsx",
        description: "Bottom CTA section to book a demo",
        patterns: ["PrimaryCTA"],
      },
    ],
  },
  {
    page: "Product",
    route: "/product",
    description: "Product overview page showing features and capabilities",
    sections: [
      {
        name: "ProductHero",
        path: "components/product/product-hero.tsx",
        description: "Product page hero using TextHero pattern",
        patterns: ["TextHero"],
      },
      {
        name: "ProductUseCases",
        path: "components/product/product-use-cases.tsx",
        description: "Use cases grid showing what the product handles",
        patterns: ["SectionHeader", "FeatureGrid"],
      },
      {
        name: "ProductChannels",
        path: "components/product/product-channels.tsx",
        description: "Supported communication channels (email, chat, etc.)",
        patterns: ["SectionHeader", "Custom Grid"],
      },
      {
        name: "ProductBenefits",
        path: "components/product/product-benefits.tsx",
        description: "Key benefits and value propositions",
        patterns: ["SectionHeader", "FeatureGrid"],
      },
      {
        name: "ProductWhySwitch",
        path: "components/product/product-why-switch.tsx",
        description: "Comparison or reasons to switch section",
        patterns: ["SectionHeader", "Custom Layout"],
      },
      {
        name: "BookDemoCTA",
        path: "components/features/book-demo-cta.tsx",
        description: "Bottom CTA section",
        patterns: ["PrimaryCTA"],
      },
    ],
  },
  {
    page: "Pricing",
    route: "/pricing",
    description: "Pricing plans and FAQ page",
    sections: [
      {
        name: "PricingHero",
        path: "components/pricing/pricing-hero.tsx",
        description: "Pricing page hero with headline",
        patterns: ["TextHero"],
      },
      {
        name: "PricingCards",
        path: "components/features/pricing-cards.tsx",
        description: "Pricing tier cards with features list",
        patterns: ["Card", "Button", "Badge"],
      },
      {
        name: "PricingFAQ",
        path: "components/pricing/pricing-faq.tsx",
        description: "Frequently asked questions accordion",
        patterns: ["SectionHeader", "Accordion"],
      },
      {
        name: "BookDemoCTA",
        path: "components/features/book-demo-cta.tsx",
        description: "Bottom CTA section",
        patterns: ["PrimaryCTA"],
      },
    ],
  },
  {
    page: "Demo",
    route: "/demo",
    description: "Demo booking page with video preview",
    sections: [
      {
        name: "DemoVideo",
        path: "components/demo/demo-video.tsx",
        description: "Hero section with embedded demo video",
        patterns: ["TextHero", "Video Embed"],
      },
      {
        name: "BookDemoCTA",
        path: "components/features/book-demo-cta.tsx",
        description: "CTA with Cal.com booking integration",
        patterns: ["PrimaryCTA", "Cal.com Embed"],
      },
    ],
  },
  {
    page: "Integrations",
    route: "/integrations",
    description: "Integrations overview and individual integration pages",
    sections: [
      {
        name: "IntegrationsHero",
        path: "components/integrations/integrations-hero.tsx",
        description: "Hero for integrations landing page",
        patterns: ["TextHero"],
      },
      {
        name: "IntegrationsGrid",
        path: "components/integrations/integrations-grid.tsx",
        description: "Grid of all available integrations with logos",
        patterns: ["SectionHeader", "Custom Grid", "Card"],
      },
      {
        name: "IntegrationHero",
        path: "components/integrations/integration-hero.tsx",
        description: "Individual integration page hero",
        patterns: ["TextHero", "Badge"],
      },
      {
        name: "IntegrationFeatures",
        path: "components/integrations/integration-features.tsx",
        description: "Features specific to each integration",
        patterns: ["SectionHeader", "FeatureGrid"],
      },
    ],
  },
  {
    page: "Academy",
    route: "/academy",
    description: "Learning resources and course pages",
    sections: [
      {
        name: "AcademyHero",
        path: "components/academy/academy-hero.tsx",
        description: "Academy landing page hero",
        patterns: ["TextHero"],
      },
      {
        name: "AcademyGuideContent",
        path: "components/academy/academy-guide-content.tsx",
        description: "Individual guide/course content layout",
        patterns: ["Custom Prose Layout"],
      },
    ],
  },
  {
    page: "Case Study (Viamaja)",
    route: "/cases/viamaja",
    description: "Detailed case study page with journey timeline and results",
    sections: [
      {
        name: "CaseHero",
        path: "components/case/case-hero.tsx",
        description: "Case study hero with company info and key stats",
        patterns: ["Custom Hero", "Stats Grid"],
      },
      {
        name: "CaseTechStack",
        path: "components/case/case-tech-stack.tsx",
        description: "Technology stack and integrations used",
        patterns: ["SectionHeader", "Badge", "Custom Grid"],
      },
      {
        name: "CaseJourney",
        path: "components/case/case-journey.tsx",
        description: "Timeline showing implementation journey",
        patterns: ["SectionHeader", "Custom Timeline"],
      },
      {
        name: "CaseTicketDistribution",
        path: "components/case/case-ticket-distribution.tsx",
        description: "Chart showing ticket category breakdown",
        patterns: ["SectionHeader", "Custom Chart"],
      },
      {
        name: "CaseResolutionTime",
        path: "components/case/case-resolution-time.tsx",
        description: "Before/after resolution time comparison",
        patterns: ["SectionHeader", "Custom Stats"],
      },
      {
        name: "CaseMigration",
        path: "components/case/case-migration.tsx",
        description: "Migration process explanation",
        patterns: ["SectionHeader", "FeatureGrid"],
      },
      {
        name: "CaseTestimonial",
        path: "components/case/case-testimonial.tsx",
        description: "Customer quote and testimonial",
        patterns: ["Custom Quote Layout", "Avatar"],
      },
      {
        name: "BookDemoCTA",
        path: "components/features/book-demo-cta.tsx",
        description: "Bottom CTA section",
        patterns: ["PrimaryCTA"],
      },
    ],
  },
  {
    page: "About",
    route: "/about",
    description: "Company information and team page",
    sections: [
      {
        name: "AboutHero",
        path: "components/about/about-hero.tsx",
        description: "About page hero section",
        patterns: ["TextHero"],
      },
      {
        name: "AboutMission",
        path: "components/about/about-mission.tsx",
        description: "Company mission and values",
        patterns: ["SectionHeader", "Custom Layout"],
      },
      {
        name: "AboutTeam",
        path: "components/about/about-team.tsx",
        description: "Team members grid",
        patterns: ["SectionHeader", "Avatar", "Card"],
      },
      {
        name: "AboutBackground",
        path: "components/about/about-background.tsx",
        description: "Company background/story",
        patterns: ["SectionHeader", "Custom Layout"],
      },
    ],
  },
  {
    page: "Contact",
    route: "/contact",
    description: "Contact form and information",
    sections: [
      {
        name: "ContactHero",
        path: "components/contact/contact-hero.tsx",
        description: "Contact page hero",
        patterns: ["TextHero"],
      },
      {
        name: "ContactForm",
        path: "components/contact/contact-form.tsx",
        description: "Contact form with validation",
        patterns: ["Input", "Textarea", "Select", "Button", "Label"],
      },
      {
        name: "PrimaryCTA",
        path: "components/patterns/primary-cta.tsx",
        description: "Bottom CTA section",
        patterns: ["PrimaryCTA"],
      },
    ],
  },
  {
    page: "Press",
    route: "/press",
    description: "Press kit and media resources",
    sections: [
      {
        name: "PressHero",
        path: "components/press/press-hero.tsx",
        description: "Press page hero",
        patterns: ["TextHero"],
      },
      {
        name: "MediaKit",
        path: "components/press/media-kit.tsx",
        description: "Downloadable media assets",
        patterns: ["SectionHeader", "Card", "Button"],
      },
      {
        name: "PressContact",
        path: "components/press/press-contact.tsx",
        description: "Press contact information",
        patterns: ["SectionHeader", "Card"],
      },
    ],
  },
  {
    page: "Brand",
    route: "/brand",
    description: "Brand assets, guidelines, and media kit",
    sections: [
      {
        name: "BrandHero",
        path: "components/brand/brand-hero.tsx",
        description: "Brand page hero section",
        patterns: ["TextHero"],
      },
      {
        name: "BrandAssets",
        path: "components/brand/brand-assets.tsx",
        description: "Downloadable brand assets (logos, icons)",
        patterns: ["SectionHeader", "Card", "Button"],
      },
      {
        name: "BrandColors",
        path: "components/brand/brand-colors.tsx",
        description: "Brand color palette with hex values",
        patterns: ["SectionHeader", "Custom Grid"],
      },
      {
        name: "BrandContact",
        path: "components/brand/brand-contact.tsx",
        description: "Brand/press contact information",
        patterns: ["SectionHeader", "Card"],
      },
    ],
  },
  {
    page: "Case Studies",
    route: "/cases",
    description: "Customer success stories and case studies landing page",
    sections: [
      {
        name: "CaseStudiesHero",
        path: "components/case-studies/case-studies-hero.tsx",
        description: "Case studies landing page hero",
        patterns: ["TextHero"],
      },
      {
        name: "CaseStudiesGrid",
        path: "components/case-studies/case-studies-grid.tsx",
        description: "Grid of case study cards with previews",
        patterns: ["SectionHeader", "Card", "Custom Grid"],
      },
      {
        name: "BookDemoCTA",
        path: "components/features/book-demo-cta.tsx",
        description: "Bottom CTA section",
        patterns: ["PrimaryCTA"],
      },
    ],
  },
  {
    page: "Privacy Policy",
    route: "/privacy",
    description: "Privacy policy and data protection information",
    sections: [
      {
        name: "PrivacyHero",
        path: "app/privacy/page.tsx (inline)",
        description: "Privacy page hero with title and last updated date",
        patterns: ["Custom Hero", "Typography"],
      },
      {
        name: "PrivacySections",
        path: "app/privacy/page.tsx (inline)",
        description: "Privacy policy content sections (GDPR, data use, etc.)",
        patterns: ["Card", "Custom Prose Layout"],
      },
    ],
  },
  {
    page: "Terms of Service",
    route: "/terms",
    description: "Terms of service and legal agreements",
    sections: [
      {
        name: "TermsHero",
        path: "app/terms/page.tsx (inline)",
        description: "Terms page hero with title and last updated date",
        patterns: ["Custom Hero", "Typography"],
      },
      {
        name: "TermsSections",
        path: "app/terms/page.tsx (inline)",
        description: "Terms of service content sections",
        patterns: ["Card", "Custom Prose Layout"],
      },
    ],
  },
]

export default function ShowcasePage() {
  return (
    <TooltipProvider>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="pt-24 lg:pt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link href="/showcase">Showcase</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Components</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>

        {/* Hero Section */}
        <section className="pt-8 pb-8 lg:pt-12 lg:pb-12 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Component Library
              </span>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground">
                Component Showcase
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Browse all available components and see how pages are built. Use this as a reference
                when prompting AI to build new pages.
              </p>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="py-8 lg:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Tabs defaultValue="sections" className="w-full">
              <TabsList className="mb-8">
                <TabsTrigger value="sections">Page Sections</TabsTrigger>
                <TabsTrigger value="primitives">Primitives & Patterns</TabsTrigger>
                <TabsTrigger value="demo-views">Demo Views</TabsTrigger>
              </TabsList>

              {/* Sections Tab */}
              <TabsContent value="sections" className="space-y-4">
                <p className="text-sm text-muted-foreground mb-6">
                  Each page is built from section components. Expand a page to see what sections it uses and what patterns are inside each section.
                </p>
                <Accordion type="single" collapsible className="space-y-2">
                  {pagesSections.map((page) => (
                    <AccordionItem
                      key={page.route}
                      value={page.route}
                      className="border border-border rounded-sm overflow-hidden"
                    >
                      <AccordionTrigger className="px-6 py-4 hover:bg-secondary/30 hover:no-underline">
                        <div className="flex items-center gap-3 text-left">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground">{page.page}</span>
                              <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
                                {page.route}
                              </code>
                            </div>
                            <p className="text-sm text-muted-foreground font-normal mt-0.5">
                              {page.description}
                            </p>
                          </div>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-4 pt-2">
                        <div className="border-t border-border pt-4">
                          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                            {page.sections.length} Sections
                          </p>
                          {page.sections.map((section) => (
                            <SectionItem
                              key={section.name}
                              name={section.name}
                              path={section.path}
                              description={section.description}
                              patterns={section.patterns}
                            />
                          ))}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabsContent>

              {/* Primitives & Patterns Tab */}
              <TabsContent value="primitives" className="space-y-4">
                <p className="text-sm text-muted-foreground mb-6">
                  Low-level UI components and reusable patterns. Use Button for all buttons (not the standard Button).
                </p>

                {/* Buttons Section */}
                <ShowcaseSection
                  title="Buttons"
                  description="Button is the primary button component used throughout the site"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="Button (Primary Button)"
                      code={`import { Button } from "@/components/ui/square-button"

// Variants: primary, secondary, outline, ghost, cta-primary, cta-outline
// Sizes: sm, md, lg, icon

<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>`}
                    >
                      <div className="flex flex-wrap gap-3">
                        <Button variant="primary">Primary</Button>
                        <Button variant="secondary">Secondary</Button>
                        <Button variant="outline">Outline</Button>
                        <Button variant="ghost">Ghost</Button>
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Button Sizes"
                      code={`<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <Button size="sm">Small</Button>
                        <Button size="md">Medium</Button>
                        <Button size="lg">Large</Button>
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Button with Icons"
                      code={`<Button variant="primary">
  <Mail className="w-4 h-4" />
  Send Email
</Button>

<Button variant="outline">
  Learn More
  <ArrowRight className="w-4 h-4" />
</Button>

<Button variant="secondary" size="icon">
  <Settings className="w-4 h-4" />
</Button>`}
                    >
                      <div className="flex flex-wrap gap-3">
                        <Button variant="primary">
                          <Mail className="w-4 h-4" />
                          Send Email
                        </Button>
                        <Button variant="outline">
                          Learn More
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                        <Button variant="secondary" size="icon">
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="CTA Button Variants (for dark backgrounds)"
                      code={`// Use these on PrimaryCTA backgrounds
<Button variant="cta-primary">CTA Primary</Button>
<Button variant="cta-outline">CTA Outline</Button>`}
                    >
                      <div className="flex flex-wrap gap-3 p-6 bg-primary rounded-sm">
                        <Button variant="cta-primary">CTA Primary</Button>
                        <Button variant="cta-outline">CTA Outline</Button>
                      </div>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

                {/* Badges Section */}
                <ShowcaseSection
                  title="Badges"
                  description="Small status indicators and labels"
                >
                  <ComponentPreview
                    title="Badge Variants"
                    code={`import { Badge } from "@/components/ui/badge"

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>`}
                  >
                    <div className="flex flex-wrap gap-3">
                      <Badge>Default</Badge>
                      <Badge variant="secondary">Secondary</Badge>
                      <Badge variant="destructive">Destructive</Badge>
                      <Badge variant="outline">Outline</Badge>
                    </div>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Autopilot Indicators Section */}
                <ShowcaseSection
                  title="Autopilot Indicators"
                  description="Components for indicating AI/Autopilot features"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="LightningIcon"
                      code={`import { LightningIcon } from "@/components/ui/lightning-icon"

// Sizes: sm, md, lg
<LightningIcon size="sm" />
<LightningIcon size="md" />
<LightningIcon size="lg" />`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col items-center gap-2">
                          <LightningIcon size="sm" />
                          <span className="text-xs text-muted-foreground">sm</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <LightningIcon size="md" />
                          <span className="text-xs text-muted-foreground">md</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                          <LightningIcon size="lg" />
                          <span className="text-xs text-muted-foreground">lg</span>
                        </div>
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="AutopilotBadge (Default)"
                      code={`import { AutopilotBadge } from "@/components/ui/autopilot-badge"

// Default variant - icon has background, text does not
<AutopilotBadge />
<AutopilotBadge>78% Autopilot</AutopilotBadge>`}
                    >
                      <div className="space-y-4">
                        <AutopilotBadge />
                        <AutopilotBadge>78% Autopilot</AutopilotBadge>
                        <AutopilotBadge>Handled by Wilmo Autopilot</AutopilotBadge>
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="AutopilotBadge (Filled)"
                      code={`import { AutopilotBadge } from "@/components/ui/autopilot-badge"

// Filled variant - entire badge has background
<AutopilotBadge variant="filled" />
<AutopilotBadge variant="filled">78% Autopilot</AutopilotBadge>`}
                    >
                      <div className="flex flex-wrap gap-3">
                        <AutopilotBadge variant="filled" />
                        <AutopilotBadge variant="filled">78% Autopilot</AutopilotBadge>
                        <AutopilotBadge variant="filled">On Autopilot</AutopilotBadge>
                      </div>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

                {/* Form Inputs Section */}
                <ShowcaseSection
                  title="Form Inputs"
                  description="Input fields, textareas, and form controls"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="Input"
                      code={`import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="you@example.com" />
</div>`}
                    >
                      <div className="max-w-sm space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="you@example.com" />
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Input with Icon"
                      code={`<div className="relative">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
  <Input className="pl-10" placeholder="Search..." />
</div>`}
                    >
                      <div className="max-w-sm relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input className="pl-10" placeholder="Search..." />
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Textarea"
                      code={`import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="Type your message..." />`}
                    >
                      <div className="max-w-sm">
                        <Textarea placeholder="Type your message..." />
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Checkbox & Switch"
                      code={`import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"

<div className="flex items-center gap-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms</Label>
</div>

<div className="flex items-center gap-2">
  <Switch id="notifications" />
  <Label htmlFor="notifications">Enable notifications</Label>
</div>`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Checkbox id="terms" />
                          <Label htmlFor="terms">Accept terms and conditions</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch id="notifications" />
                          <Label htmlFor="notifications">Enable notifications</Label>
                        </div>
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Select"
                      code={`import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

<Select>
  <SelectTrigger className="w-[200px]">
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>`}
                    >
                      <Select>
                        <SelectTrigger className="w-[200px]">
                          <SelectValue placeholder="Select option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="option1">Option 1</SelectItem>
                          <SelectItem value="option2">Option 2</SelectItem>
                          <SelectItem value="option3">Option 3</SelectItem>
                        </SelectContent>
                      </Select>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Slider"
                      code={`import { Slider } from "@/components/ui/slider"

<Slider defaultValue={[50]} max={100} step={1} />`}
                    >
                      <div className="max-w-sm">
                        <Slider defaultValue={[50]} max={100} step={1} />
                      </div>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

                {/* Tabs & Accordion Section */}
                <ShowcaseSection
                  title="Tabs & Accordion"
                  description="Components for organizing content"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="Tabs"
                      code={`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content for tab 1</TabsContent>
  <TabsContent value="tab2">Content for tab 2</TabsContent>
</Tabs>`}
                    >
                      <Tabs defaultValue="account" className="max-w-md">
                        <TabsList>
                          <TabsTrigger value="account">Account</TabsTrigger>
                          <TabsTrigger value="password">Password</TabsTrigger>
                          <TabsTrigger value="settings">Settings</TabsTrigger>
                        </TabsList>
                        <TabsContent value="account" className="p-4 border border-border rounded-sm mt-2">
                          <p className="text-sm text-muted-foreground">Manage your account settings here.</p>
                        </TabsContent>
                        <TabsContent value="password" className="p-4 border border-border rounded-sm mt-2">
                          <p className="text-sm text-muted-foreground">Change your password here.</p>
                        </TabsContent>
                        <TabsContent value="settings" className="p-4 border border-border rounded-sm mt-2">
                          <p className="text-sm text-muted-foreground">Configure app settings here.</p>
                        </TabsContent>
                      </Tabs>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Accordion"
                      code={`import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Question 1?</AccordionTrigger>
    <AccordionContent>Answer to question 1.</AccordionContent>
  </AccordionItem>
</Accordion>`}
                    >
                      <Accordion type="single" collapsible className="max-w-md">
                        <AccordionItem value="item-1">
                          <AccordionTrigger>What is this component library?</AccordionTrigger>
                          <AccordionContent>
                            This is a collection of reusable components built with Radix UI and Tailwind CSS.
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                          <AccordionTrigger>How do I use these components?</AccordionTrigger>
                          <AccordionContent>
                            Import them from the components/ui directory and use them in your pages.
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

                {/* Feedback Section */}
                <ShowcaseSection
                  title="Feedback"
                  description="Components for displaying status messages"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="Progress"
                      code={`import { Progress } from "@/components/ui/progress"

<Progress value={60} />`}
                    >
                      <div className="space-y-4 max-w-md">
                        <Progress value={33} />
                        <Progress value={66} />
                        <Progress value={100} />
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Skeleton"
                      code={`import { Skeleton } from "@/components/ui/skeleton"

<Skeleton className="h-4 w-[250px]" />`}
                    >
                      <div className="space-y-3 max-w-md">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <Skeleton className="h-4 w-[250px]" />
                        <Skeleton className="h-4 w-[200px]" />
                      </div>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

                {/* Tooltip Section */}
                <ShowcaseSection
                  title="Tooltip"
                  description="Hover tooltips for additional context"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="Tooltip"
                      code={`import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Hover me</Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>Tooltip content</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`}
                    >
                      <div className="flex gap-4">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button variant="outline">Hover me</Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>This is a tooltip</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

                {/* Pattern Components Section */}
                <ShowcaseSection
                  title="Pattern Components"
                  description="Higher-level reusable patterns for building page sections"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="SectionHeader"
                      code={`import { SectionHeader } from "@/components/patterns/section-header"

<SectionHeader
  label="Features"
  title="Build better products"
  description="Optional description text."
  align="left" // or "center"
  maxWidth="md" // "sm", "md", "lg"
/>`}
                    >
                      <SectionHeader
                        label="Features"
                        title="Build better products, faster"
                        description="Use our powerful tools to streamline your workflow."
                      />
                    </ComponentPreview>

                    <ComponentPreview
                      title="FeatureGrid (Bordered)"
                      code={`import { FeatureGrid } from "@/components/patterns/feature-grid"

<FeatureGrid
  features={[
    { icon: Zap, title: "Fast", description: "Lightning speed" },
    { icon: Shield, title: "Secure", description: "Enterprise grade" },
  ]}
  columns={2} // 2, 3, or 4
  variant="bordered" // "bordered" or "cards"
/>`}
                    >
                      <FeatureGrid
                        features={[
                          { icon: Zap, title: "Lightning Fast", description: "Optimized for speed." },
                          { icon: Shield, title: "Enterprise Security", description: "Bank-level encryption." },
                          { icon: Globe, title: "Global Scale", description: "Deploy worldwide." },
                          { icon: Star, title: "Premium Support", description: "24/7 support team." },
                        ]}
                        columns={2}
                        variant="bordered"
                      />
                    </ComponentPreview>

                    <ComponentPreview
                      title="FeatureGrid (Cards)"
                      code={`<FeatureGrid
  features={[...]}
  columns={3}
  variant="cards"
/>`}
                    >
                      <FeatureGrid
                        features={[
                          { icon: Zap, title: "Fast", description: "Quick response times." },
                          { icon: Shield, title: "Secure", description: "Enterprise grade." },
                          { icon: Globe, title: "Global", description: "Worldwide reach." },
                        ]}
                        columns={3}
                        variant="cards"
                      />
                    </ComponentPreview>

                    <ComponentPreview
                      title="PrimaryCTA"
                      code={`import { PrimaryCTA } from "@/components/patterns/primary-cta"

<PrimaryCTA
  title="Ready to get started?"
  description="Join thousands of companies."
  buttons={[
    { label: "Get Started", href: "/demo", showArrow: true },
    { label: "Learn More", href: "/product", variant: "outline" },
  ]}
  background="grid" // "grid", "blur", or "none"
  icon={Zap} // optional
  borderTop // optional
/>`}
                    >
                      <div className="-mx-6 -mb-6">
                        <PrimaryCTA
                          title="Ready to get started?"
                          description="Join thousands of companies using our platform."
                          buttons={[
                            { label: "Get Started", href: "/demo", showArrow: true },
                            { label: "Learn More", href: "/product", variant: "outline" },
                          ]}
                          background="grid"
                          className="py-12"
                        />
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="TextHero"
                      code={`import { TextHero } from "@/components/patterns"

<TextHero
  label="Product"
  title="AI-Powered Support"
  highlightedTitle="For E-commerce" // optional, appears below title
  description="Wilmo handles your customer inquiries automatically."
/>`}
                    >
                      <div className="text-center py-8">
                        <span className="text-sm font-medium text-primary uppercase tracking-wider">
                          Product
                        </span>
                        <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
                          AI-Powered Support
                        </h2>
                        <p className="mt-2 text-2xl sm:text-3xl font-serif font-medium tracking-tight text-primary">
                          For E-commerce
                        </p>
                        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                          Wilmo handles your customer inquiries automatically.
                        </p>
                      </div>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

                {/* Typography Section */}
                <ShowcaseSection
                  title="Typography"
                  description="Text styles and font conventions"
                >
                  <ComponentPreview
                    title="Headings and Text"
                    code={`// Headings use Playfair Display (font-serif)
<h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight">
  Hero Heading
</h1>

<h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight">
  Section Heading
</h2>

// Labels use uppercase tracking
<span className="text-sm font-medium text-primary uppercase tracking-wider">
  Section Label
</span>

// Body text
<p className="text-lg text-muted-foreground leading-relaxed">
  Large body text
</p>`}
                  >
                    <div className="space-y-6">
                      <span className="text-sm font-medium text-primary uppercase tracking-wider block">
                        Section Label
                      </span>
                      <h1 className="text-4xl sm:text-5xl font-serif font-medium tracking-tight text-foreground">
                        Hero Heading (H1)
                      </h1>
                      <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
                        Section Heading (H2)
                      </h2>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        Large body text used for descriptions.
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Standard body text for general content.
                      </p>
                    </div>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Colors Section */}
                <ShowcaseSection
                  title="Colors"
                  description="Design system color tokens"
                >
                  <ComponentPreview
                    title="Color Tokens"
                    code={`// Primary colors
className="bg-primary text-primary-foreground"
className="text-primary"

// Secondary
className="bg-secondary text-secondary-foreground"

// Muted
className="text-muted-foreground"
className="bg-muted"

// Borders
className="border border-border"`}
                  >
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <div className="h-16 rounded-sm bg-primary" />
                        <p className="text-xs text-muted-foreground">Primary</p>
                      </div>
                      <div className="space-y-2">
                        <div className="h-16 rounded-sm bg-secondary" />
                        <p className="text-xs text-muted-foreground">Secondary</p>
                      </div>
                      <div className="space-y-2">
                        <div className="h-16 rounded-sm bg-muted" />
                        <p className="text-xs text-muted-foreground">Muted</p>
                      </div>
                      <div className="space-y-2">
                        <div className="h-16 rounded-sm bg-destructive" />
                        <p className="text-xs text-muted-foreground">Destructive</p>
                      </div>
                    </div>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Dialog Section */}
                <ShowcaseSection
                  title="Dialog"
                  description="Modal dialogs for focused interactions"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="Dialog"
                      code={`import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>
        Dialog description text.
      </DialogDescription>
    </DialogHeader>
    <div>Dialog content here...</div>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`}
                    >
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline">Open Dialog</Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit Profile</DialogTitle>
                            <DialogDescription>
                              Make changes to your profile here. Click save when you&apos;re done.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="space-y-2">
                              <Label htmlFor="name">Name</Label>
                              <Input id="name" defaultValue="John Doe" />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="email">Email</Label>
                              <Input id="email" defaultValue="john@example.com" />
                            </div>
                          </div>
                          <DialogFooter>
                            <Button variant="outline">Cancel</Button>
                            <Button>Save changes</Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                    </ComponentPreview>

                    <ComponentPreview
                      title="AlertDialog"
                      code={`import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`}
                    >
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive">Delete Account</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete your
                              account and remove your data from our servers.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction>Yes, delete account</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

                {/* Sheet Section */}
                <ShowcaseSection
                  title="Sheet"
                  description="Slide-out panels for secondary content"
                >
                  <ComponentPreview
                    title="Sheet"
                    code={`import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">Open Sheet</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Sheet Title</SheetTitle>
      <SheetDescription>
        Sheet description text.
      </SheetDescription>
    </SheetHeader>
    <div>Sheet content here...</div>
  </SheetContent>
</Sheet>`}
                  >
                    <div className="flex gap-3">
                      <Sheet>
                        <SheetTrigger asChild>
                          <Button variant="outline">Open Sheet (Right)</Button>
                        </SheetTrigger>
                        <SheetContent>
                          <SheetHeader>
                            <SheetTitle>Settings</SheetTitle>
                            <SheetDescription>
                              Adjust your preferences here.
                            </SheetDescription>
                          </SheetHeader>
                          <div className="py-4 space-y-4">
                            <div className="flex items-center justify-between">
                              <Label htmlFor="notifications">Notifications</Label>
                              <Switch id="notifications" />
                            </div>
                            <div className="flex items-center justify-between">
                              <Label htmlFor="marketing">Marketing emails</Label>
                              <Switch id="marketing" />
                            </div>
                          </div>
                        </SheetContent>
                      </Sheet>
                    </div>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Dropdown Menu Section */}
                <ShowcaseSection
                  title="Dropdown Menu"
                  description="Contextual menus triggered by a button"
                >
                  <ComponentPreview
                    title="DropdownMenu"
                    code={`import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Logout</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`}
                  >
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                          <Settings className="w-4 h-4 mr-2" />
                          Options
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Profile</DropdownMenuItem>
                        <DropdownMenuItem>Billing</DropdownMenuItem>
                        <DropdownMenuItem>Settings</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">Logout</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Popover Section */}
                <ShowcaseSection
                  title="Popover"
                  description="Floating content panels"
                >
                  <ComponentPreview
                    title="Popover"
                    code={`import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open Popover</Button>
  </PopoverTrigger>
  <PopoverContent>
    <p>Popover content here</p>
  </PopoverContent>
</Popover>`}
                  >
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline">Open Popover</Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-80">
                        <div className="space-y-2">
                          <h4 className="font-medium leading-none">Dimensions</h4>
                          <p className="text-sm text-muted-foreground">
                            Set the dimensions for the layer.
                          </p>
                        </div>
                        <div className="grid gap-2 pt-4">
                          <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="width">Width</Label>
                            <Input id="width" defaultValue="100%" className="col-span-2 h-8" />
                          </div>
                          <div className="grid grid-cols-3 items-center gap-4">
                            <Label htmlFor="height">Height</Label>
                            <Input id="height" defaultValue="25px" className="col-span-2 h-8" />
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Radio Group Section */}
                <ShowcaseSection
                  title="Radio Group"
                  description="Single selection from multiple options"
                >
                  <ComponentPreview
                    title="RadioGroup"
                    code={`import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<RadioGroup defaultValue="option-1">
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="option-1" id="option-1" />
    <Label htmlFor="option-1">Option 1</Label>
  </div>
  <div className="flex items-center space-x-2">
    <RadioGroupItem value="option-2" id="option-2" />
    <Label htmlFor="option-2">Option 2</Label>
  </div>
</RadioGroup>`}
                  >
                    <RadioGroup defaultValue="comfortable" className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="default" id="r1" />
                        <Label htmlFor="r1">Default</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="comfortable" id="r2" />
                        <Label htmlFor="r2">Comfortable</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="compact" id="r3" />
                        <Label htmlFor="r3">Compact</Label>
                      </div>
                    </RadioGroup>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Separator Section */}
                <ShowcaseSection
                  title="Separator"
                  description="Visual dividers between content"
                >
                  <ComponentPreview
                    title="Separator"
                    code={`import { Separator } from "@/components/ui/separator"

<Separator />
<Separator orientation="vertical" />`}
                  >
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium">Section Title</h4>
                        <p className="text-sm text-muted-foreground">Section description.</p>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="text-sm font-medium">Another Section</h4>
                        <p className="text-sm text-muted-foreground">More content here.</p>
                      </div>
                      <div className="flex h-5 items-center space-x-4 text-sm">
                        <div>Blog</div>
                        <Separator orientation="vertical" />
                        <div>Docs</div>
                        <Separator orientation="vertical" />
                        <div>Source</div>
                      </div>
                    </div>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Table Section */}
                <ShowcaseSection
                  title="Table"
                  description="Data tables for displaying tabular information"
                >
                  <ComponentPreview
                    title="Table"
                    code={`import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell>Active</TableCell>
    </TableRow>
  </TableBody>
</Table>`}
                  >
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Invoice</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Method</TableHead>
                          <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">INV001</TableCell>
                          <TableCell><Badge variant="secondary">Paid</Badge></TableCell>
                          <TableCell>Credit Card</TableCell>
                          <TableCell className="text-right">$250.00</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">INV002</TableCell>
                          <TableCell><Badge variant="outline">Pending</Badge></TableCell>
                          <TableCell>PayPal</TableCell>
                          <TableCell className="text-right">$150.00</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">INV003</TableCell>
                          <TableCell><Badge variant="secondary">Paid</Badge></TableCell>
                          <TableCell>Bank Transfer</TableCell>
                          <TableCell className="text-right">$350.00</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Scroll Area Section */}
                <ShowcaseSection
                  title="Scroll Area"
                  description="Custom scrollable containers"
                >
                  <ComponentPreview
                    title="ScrollArea"
                    code={`import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea className="h-[200px] w-[350px] rounded-md border p-4">
  {/* Scrollable content */}
</ScrollArea>`}
                  >
                    <ScrollArea className="h-[200px] w-full max-w-[350px] rounded-md border p-4">
                      <div className="space-y-4">
                        {Array.from({ length: 10 }).map((_, i) => (
                          <div key={i} className="text-sm">
                            <p className="font-medium">Item {i + 1}</p>
                            <p className="text-muted-foreground">Description for item {i + 1}</p>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </ComponentPreview>
                </ShowcaseSection>

                {/* Loading States Section */}
                <ShowcaseSection
                  title="Loading States"
                  description="Components for indicating loading and empty states"
                >
                  <div className="space-y-8">
                    <ComponentPreview
                      title="Spinner"
                      code={`import { Spinner } from "@/components/ui/spinner"

<Spinner />
<Spinner className="w-8 h-8" />`}
                    >
                      <div className="flex items-center gap-4">
                        <Spinner />
                        <Spinner className="w-6 h-6" />
                        <Spinner className="w-8 h-8" />
                      </div>
                    </ComponentPreview>

                    <ComponentPreview
                      title="Empty State"
                      code={`import { Empty, EmptyMedia, EmptyTitle, EmptyDescription } from "@/components/ui/empty"

<Empty className="border">
  <EmptyMedia variant="icon">
    <Search className="size-5" />
  </EmptyMedia>
  <EmptyTitle>No results found</EmptyTitle>
  <EmptyDescription>Try adjusting your search.</EmptyDescription>
  <Button variant="outline" size="sm">Clear filters</Button>
</Empty>`}
                    >
                      <Empty className="border">
                        <EmptyMedia variant="icon">
                          <Search className="size-5" />
                        </EmptyMedia>
                        <EmptyTitle>No results found</EmptyTitle>
                        <EmptyDescription>Try adjusting your search or filter criteria.</EmptyDescription>
                        <Button variant="outline" size="sm">Clear filters</Button>
                      </Empty>
                    </ComponentPreview>
                  </div>
                </ShowcaseSection>

              </TabsContent>

              {/* Demo Views Tab */}
              <TabsContent value="demo-views" className="space-y-4">
                <p className="text-sm text-muted-foreground mb-6">
                  This section documents the demo system used to showcase Wilmo&apos;s AI capabilities. It includes event types, shared components, and the standard channel demos.
                </p>

                {/* Event Types Section */}
                <Accordion type="single" collapsible className="space-y-2">
                  <AccordionItem value="event-types" className="border border-border rounded-sm overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 hover:bg-secondary/30 hover:no-underline">
                      <div className="flex items-center gap-3 text-left">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">Event Types</span>
                            <Badge variant="outline">5 Types</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground font-normal mt-0.5">
                            Different event cards that display contextual information during AI processing
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-4 pt-4">
                        {/* Event Types Introduction */}
                        <div className="p-4 bg-secondary/50 rounded-sm border border-border">
                          <h4 className="font-medium text-foreground mb-2">How Event Types Work</h4>
                          <p className="text-sm text-foreground/80 mb-3">
                            Event types are defined in <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">components/demo/types.ts</code>.
                            The <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">EventType</code> can be one of:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <Badge>order</Badge>
                            <Badge>customer</Badge>
                            <Badge>tracking</Badge>
                            <Badge>ticket</Badge>
                            <Badge variant="secondary">generic</Badge>
                          </div>
                        </div>

                        <CodeBlock code={`// Define the event type
export type EventType = 'order' | 'customer' | 'tracking' | 'ticket' | 'generic'

// EventData interface supports all event-specific fields
export interface EventData {
  title: string
  type?: EventType
  details: { label: string; value: string }[]
  // Order-specific
  orderNumber?: string
  orderStatus?: string
  lineItems?: { title: string; quantity: number; price: string }[]
  // Customer-specific
  customerName?: string
  customerEmail?: string
  totalOrders?: number
  totalSpent?: string
  // Tracking-specific
  trackingNumber?: string
  carrier?: string
  trackingStatus?: string
  trackingEvents?: { description: string; location: string; timestamp: string }[]
  // Ticket-specific
  ticketNumber?: string
  ticketSubject?: string
  ticketStatus?: string
  previousStatus?: string
}`} />

                        {/* Nested Accordions for each Event Type */}
                        <Accordion type="single" collapsible className="space-y-2 mt-4">
                          {/* Order Event */}
                          <AccordionItem value="order-event" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">1. Order Event Card</span>
                                <Badge variant="secondary" className="text-xs">order</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Displays Shopify order details including items, status, and customer info. Used when the AI fetches or modifies orders.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                  <OrderEventCard event={{
                                    title: 'Order #12345678',
                                    type: 'order',
                                    details: [],
                                    orderNumber: '#12345678',
                                    orderStatus: 'Paid',
                                    fulfillmentStatus: 'Unfulfilled',
                                    customerEmail: 'anna@example.com',
                                    orderDate: 'Jan 18, 2026',
                                    orderTotal: '€89.00',
                                    lineItems: [
                                      { title: 'Classic T-Shirt - Black / M', quantity: 2, price: '€29.00' },
                                      { title: 'Denim Jacket - Blue / L', quantity: 1, price: '€31.00' },
                                    ],
                                  }} />
                                </div>
                                <div>
                                  <CodeBlock code={`<OrderEventCard event={{
  title: 'Order #12345678',
  type: 'order',
  orderNumber: '#12345678',
  orderStatus: 'Paid', // or 'Cancelled'
  fulfillmentStatus: 'Unfulfilled',
  customerEmail: 'anna@example.com',
  orderDate: 'Jan 18, 2026',
  orderTotal: '€89.00',
  lineItems: [
    { title: 'T-Shirt', quantity: 2, price: '€29' },
  ],
}} />`} />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* Customer Event */}
                          <AccordionItem value="customer-event" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">2. Customer Event Card</span>
                                <Badge variant="secondary" className="text-xs">customer</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows customer profile information including address and order history. Used when looking up customer details.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                  <CustomerEventCard event={{
                                    title: 'Customer Profile',
                                    type: 'customer',
                                    details: [],
                                    customerName: 'Anna Larsen',
                                    customerEmail: 'anna.larsen@example.com',
                                    customerAddress: 'Strandvejen 42, 2900 Hellerup',
                                    totalOrders: 5,
                                    totalSpent: '€423.00',
                                  }} />
                                </div>
                                <div>
                                  <CodeBlock code={`<CustomerEventCard event={{
  title: 'Customer Profile',
  type: 'customer',
  customerName: 'Anna Larsen',
  customerEmail: 'anna@example.com',
  customerAddress: 'Street 42, City',
  totalOrders: 5,
  totalSpent: '€423.00',
}} />`} />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* Tracking Event */}
                          <AccordionItem value="tracking-event" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">3. Tracking Event Card</span>
                                <Badge variant="secondary" className="text-xs">tracking</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Displays shipment tracking with a timeline of events. Used when checking parcel status from carriers like PostNord.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                  <TrackingEventCard event={{
                                    title: 'Tracking Parcel',
                                    type: 'tracking',
                                    details: [],
                                    trackingNumber: '4521-DK-12345',
                                    carrier: 'PostNord',
                                    trackingStatus: 'OUT_FOR_DELIVERY',
                                    trackingEvents: [
                                      { description: 'Out for delivery', location: 'Copenhagen', timestamp: 'Today, 08:15' },
                                      { description: 'At distribution center', location: 'Copenhagen', timestamp: 'Today, 06:00' },
                                      { description: 'In transit', location: 'Aarhus', timestamp: 'Yesterday, 18:00' },
                                    ],
                                  }} />
                                </div>
                                <div>
                                  <CodeBlock code={`<TrackingEventCard event={{
  title: 'Tracking Parcel',
  type: 'tracking',
  trackingNumber: '4521-DK-12345',
  carrier: 'PostNord',
  trackingStatus: 'OUT_FOR_DELIVERY',
  trackingEvents: [
    { description: 'Out for delivery',
      location: 'Copenhagen',
      timestamp: 'Today, 08:15' },
    // ... more events
  ],
}} />`} />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* Ticket Event */}
                          <AccordionItem value="ticket-event" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">4. Ticket Event Card</span>
                                <Badge variant="secondary" className="text-xs">ticket</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows support ticket details with status changes. Used when the AI updates ticket status.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                  <TicketEventCard event={{
                                    title: 'Updating Ticket',
                                    type: 'ticket',
                                    details: [],
                                    ticketNumber: '#52521',
                                    ticketSubject: 'Order cancellation request',
                                    previousStatus: 'Open',
                                    ticketStatus: 'Resolved',
                                    ticketCreated: 'Jan 18, 2026',
                                  }} />
                                </div>
                                <div>
                                  <CodeBlock code={`<TicketEventCard event={{
  title: 'Updating Ticket',
  type: 'ticket',
  ticketNumber: '#52521',
  ticketSubject: 'Order cancellation',
  previousStatus: 'Open',
  ticketStatus: 'Resolved',
  ticketCreated: 'Jan 18, 2026',
}} />`} />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* Generic Event */}
                          <AccordionItem value="generic-event" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">5. Generic Event Card</span>
                                <Badge variant="secondary" className="text-xs">generic</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Fallback card for any other event type. Uses the details array for custom key-value pairs.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                  <GenericEventCard event={{
                                    title: 'Checking Return Policy',
                                    type: 'generic',
                                    details: [
                                      { label: 'Days Since Order', value: '64 days' },
                                      { label: 'Return Window', value: '30 days' },
                                      { label: 'Status', value: 'Outside window' },
                                    ],
                                  }} />
                                </div>
                                <div>
                                  <CodeBlock code={`<GenericEventCard event={{
  title: 'Checking Return Policy',
  type: 'generic',
  details: [
    { label: 'Days Since Order', value: '64' },
    { label: 'Return Window', value: '30 days' },
    { label: 'Status', value: 'Outside window' },
  ],
}} />`} />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Shared Components Section */}
                  <AccordionItem value="shared-components" className="border border-border rounded-sm overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 hover:bg-secondary/30 hover:no-underline">
                      <div className="flex items-center gap-3 text-left">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">Shared Components</span>
                            <Badge variant="outline">6 Components</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground font-normal mt-0.5">
                            Reusable UI components used across chat and email demos
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-4 pt-4">
                        <div className="p-4 bg-secondary/50 rounded-sm border border-border">
                          <h4 className="font-medium text-foreground mb-2">Component Location</h4>
                          <p className="text-sm text-foreground/80">
                            All shared components are in <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">components/demo/shared.tsx</code>
                          </p>
                        </div>

                        {/* Nested Accordions for each Shared Component */}
                        <Accordion type="single" collapsible className="space-y-2 mt-4">
                          {/* BrowserChrome */}
                          <AccordionItem value="browser-chrome" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <span className="font-medium text-foreground">1. BrowserChrome</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Wrapper that simulates a browser window with traffic lights and URL bar.
                              </p>
                              <BrowserChrome url="app.wilmo.ai/demo">
                                <div className="p-6 bg-secondary/30 text-center text-sm text-foreground/60">
                                  Content goes here
                                </div>
                              </BrowserChrome>
                              <CodeBlock code={`<BrowserChrome url="app.wilmo.ai">
  {children}
</BrowserChrome>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* Chat Bubbles */}
                          <AccordionItem value="chat-bubbles" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <span className="font-medium text-foreground">2. Chat Bubbles</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Customer and Agent message bubbles for chat demos.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border space-y-4">
                                <CustomerBubble
                                  message={{ body: '<p>I need help with my order</p>' }}
                                  name="Anna"
                                  timeAgo="2m"
                                />
                                <AgentBubble
                                  message={{ body: '<p>Hi Anna! I\'d be happy to help. What\'s your order number?</p>' }}
                                  timeAgo="1m"
                                />
                              </div>
                              <CodeBlock code={`// Customer message (left-aligned)
<CustomerBubble
  message={{ body: '<p>I need help</p>' }}
  name="Anna"
  timeAgo="2m"
/>

// Agent response (right-aligned)
<AgentBubble
  message={{ body: '<p>I can help!</p>' }}
  timeAgo="1m"
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* Thinking Indicator */}
                          <AccordionItem value="thinking-indicator" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <span className="font-medium text-foreground">3. GreenThinkingIndicator</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows that the AI is processing with a pulse animation. Clicking expands the activity panel.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <GreenThinkingIndicator
                                  onClick={() => {}}
                                  isExpanded={false}
                                  duration="1m 31s"
                                  isAutopilot={true}
                                />
                              </div>
                              <CodeBlock code={`<GreenThinkingIndicator
  onClick={() => setShowPanel(true)}
  isExpanded={isExpanded}
  duration="1m 31s"
  isAutopilot={true}
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* DraftEmailComposer */}
                          <AccordionItem value="draft-email-composer" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <span className="font-medium text-foreground">4. DraftEmailComposer</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Editable email draft with recipient, content, and send button. Used in email approval flows.
                              </p>
                              <div className="max-w-md">
                                <DraftEmailComposer
                                  toEmail="customer@example.com"
                                  draftContent="<p>Hi there,</p><p>Thanks for reaching out. I've processed your request.</p><p>Best regards</p>"
                                  language="English"
                                />
                              </div>
                              <CodeBlock code={`<DraftEmailComposer
  toEmail="customer@example.com"
  draftContent="<p>Hi there...</p>"
  language="English"
  onSend={() => handleSend()}
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* DraftChatComposer */}
                          <AccordionItem value="draft-chat-composer" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <span className="font-medium text-foreground">5. DraftChatComposer</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Editable chat draft for handover scenarios where a human needs to review and send the AI&apos;s suggested response.
                              </p>
                              <div className="max-w-md p-4 bg-secondary/30 rounded-lg border border-border">
                                <DraftChatComposer
                                  draftContent="Hi there! I've reviewed your request and I'd be happy to help with that. Let me process this for you."
                                />
                              </div>
                              <CodeBlock code={`<DraftChatComposer
  draftContent="Hi there! I've reviewed..."
  onSend={() => handleSend()}
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* ApprovalCard */}
                          <AccordionItem value="approval-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <span className="font-medium text-foreground">6. ApprovalCard</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows actions awaiting human approval with approve/reject buttons.
                              </p>
                              <div className="max-w-md">
                                <ApprovalCard
                                  title="Updating ticket"
                                  ticketNumber="52847"
                                  ticketSubject="Refund request"
                                  fieldsUpdated={['status', 'priority']}
                                />
                              </div>
                              <CodeBlock code={`<ApprovalCard
  title="Updating ticket"
  ticketNumber="52847"
  ticketSubject="Refund request"
  fieldsUpdated={['status', 'priority']}
  onApprove={() => handleApprove()}
  onReject={() => handleReject()}
/>`} />
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Step Cards Section - NEW STANDALONE ACCORDION */}
                  <AccordionItem value="step-cards" className="border border-border rounded-sm overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 hover:bg-secondary/30 hover:no-underline">
                      <div className="flex items-center gap-3 text-left">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">Step Cards</span>
                            <Badge variant="outline">8 Variants</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground font-normal mt-0.5">
                            Pre-styled cards for inline display of AI actions in chat demos
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-4 pt-4">
                        <div className="p-4 bg-secondary/50 rounded-sm border border-border">
                          <h4 className="font-medium text-foreground mb-2">Step Card Types</h4>
                          <p className="text-sm text-foreground/80 mb-3">
                            Step cards show AI actions inline within chat conversations. Available types:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <Badge variant="secondary">SimpleStepCard</Badge>
                            <Badge>TrackingStepCard</Badge>
                            <Badge>OrderStepCard</Badge>
                            <Badge>CustomerStepCard</Badge>
                            <Badge>RefundStepCard</Badge>
                            <Badge>CancellationStepCard</Badge>
                            <Badge>ReturnStepCard</Badge>
                            <Badge>GenericStepCard</Badge>
                          </div>
                        </div>

                        <CodeBlock code={`import {
  SimpleStepCard,      // Generic, flexible card
  TrackingStepCard,    // Carrier & tracking info
  OrderStepCard,       // Order details
  CustomerStepCard,    // Customer profile
  RefundStepCard,      // Refund processing
  CancellationStepCard,// Order cancellation
  ReturnStepCard,      // Return creation
  GenericStepCard,     // Custom key-value pairs
} from '@/components/demo/shared'`} />

                        {/* Nested Accordions for each Step Card */}
                        <Accordion type="single" collapsible className="space-y-2 mt-4">
                          {/* SimpleStepCard */}
                          <AccordionItem value="simple-step-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">1. SimpleStepCard</span>
                                <Badge variant="secondary" className="text-xs">Generic</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                A flexible base card for custom content. Takes an icon, title, and optional children.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <SimpleStepCard
                                  icon={Package}
                                  title="Checking inventory"
                                >
                                  <p className="text-xs text-gray-500">SKU-12345</p>
                                </SimpleStepCard>
                              </div>
                              <CodeBlock code={`<SimpleStepCard
  icon={Package}
  title="Checking inventory"
  onClick={() => showDetails()}
>
  <p className="text-xs text-gray-500">SKU-12345</p>
</SimpleStepCard>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* TrackingStepCard */}
                          <AccordionItem value="tracking-step-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">2. TrackingStepCard</span>
                                <Badge variant="secondary" className="text-xs">Tracking</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows carrier, tracking number, and delivery status. Supports carrier icons.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <TrackingStepCard
                                  carrier="PostNord"
                                  trackingNumber="4521-DK-12345"
                                  status="Out for delivery"
                                />
                              </div>
                              <CodeBlock code={`<TrackingStepCard
  carrier="PostNord"
  trackingNumber="4521-DK-12345"
  status="Out for delivery"
  icon={PostNordIcon}
  onClick={() => showDetails()}
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* OrderStepCard */}
                          <AccordionItem value="order-step-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">3. OrderStepCard</span>
                                <Badge variant="secondary" className="text-xs">Order</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Displays order number, payment status, and total amount.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <OrderStepCard
                                  orderNumber="#12345678"
                                  status="Paid"
                                  total="€89.00"
                                />
                              </div>
                              <CodeBlock code={`<OrderStepCard
  orderNumber="#12345678"
  status="Paid"
  total="€89.00"
  icon={ShopifyIcon}
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* CustomerStepCard */}
                          <AccordionItem value="customer-step-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">4. CustomerStepCard</span>
                                <Badge variant="secondary" className="text-xs">Customer</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows customer name, email, order count, and lifetime value.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <CustomerStepCard
                                  name="Anna Larsen"
                                  email="anna@example.com"
                                  orderCount={5}
                                  totalSpent="€423.00"
                                />
                              </div>
                              <CodeBlock code={`<CustomerStepCard
  name="Anna Larsen"
  email="anna@example.com"
  orderCount={5}
  totalSpent="€423.00"
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* RefundStepCard */}
                          <AccordionItem value="refund-step-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">5. RefundStepCard</span>
                                <Badge variant="secondary" className="text-xs">Refund</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows refund amount, associated order, and processing status.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <RefundStepCard
                                  amount="€156.00"
                                  orderNumber="#91234"
                                  status="Processing"
                                />
                              </div>
                              <CodeBlock code={`<RefundStepCard
  amount="€156.00"
  orderNumber="#91234"
  status="Processing"
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* CancellationStepCard */}
                          <AccordionItem value="cancellation-step-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">6. CancellationStepCard</span>
                                <Badge variant="secondary" className="text-xs">Cancellation</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows order being cancelled with optional refund amount.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <CancellationStepCard
                                  orderNumber="#12345678"
                                  refundAmount="€89.00"
                                />
                              </div>
                              <CodeBlock code={`<CancellationStepCard
  orderNumber="#12345678"
  refundAmount="€89.00"
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* ReturnStepCard */}
                          <AccordionItem value="return-step-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">7. ReturnStepCard</span>
                                <Badge variant="secondary" className="text-xs">Return</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Shows return creation with order number, return type, and label status.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <ReturnStepCard
                                  orderNumber="#78234"
                                  returnType="Full refund"
                                  hasLabel={true}
                                />
                              </div>
                              <CodeBlock code={`<ReturnStepCard
  orderNumber="#78234"
  returnType="Full refund"
  hasLabel={true}
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* GenericStepCard */}
                          <AccordionItem value="generic-step-card" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">8. GenericStepCard</span>
                                <Badge variant="secondary" className="text-xs">Generic</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Flexible card with custom title and detail pairs. Use for any action type.
                              </p>
                              <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                                <GenericStepCard
                                  title="Checking policy"
                                  details={[
                                    { label: 'Return Window', value: '30 days' },
                                    { label: 'Status', value: 'Eligible' },
                                  ]}
                                />
                              </div>
                              <CodeBlock code={`<GenericStepCard
  title="Checking policy"
  details={[
    { label: 'Return Window', value: '30 days' },
    { label: 'Status', value: 'Eligible' },
  ]}
  icon={ShieldIcon}
  onClick={() => showDetails()}
/>`} />
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Activity Timeline Section */}
                  <AccordionItem value="activity-timeline" className="border border-border rounded-sm overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 hover:bg-secondary/30 hover:no-underline">
                      <div className="flex items-center gap-3 text-left">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">Activity Timeline</span>
                            <Badge variant="outline">Thinking Process</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground font-normal mt-0.5">
                            Shows the AI&apos;s step-by-step reasoning in a side panel
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-4 pt-4">
                        <div className="p-4 bg-secondary/50 rounded-sm border border-border">
                          <h4 className="font-medium text-foreground mb-2">ActivityEvent Interface</h4>
                          <p className="text-sm text-foreground/80 mb-3">
                            Each step in the timeline is an <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">ActivityEvent</code>:
                          </p>
                          <CodeBlock code={`interface ActivityEvent {
  id: string
  title: string        // e.g., "Searching orders"
  subtitle?: string    // e.g., "Order #12345"
  icon: Component      // ShopifyIcon, WilmoIcon, etc.
  iconBg?: boolean     // Use custom icon background
  pulse?: boolean      // Show pulse animation
  eventData: EventData // Data for popup on click
}`} />
                        </div>

                        {/* Timeline Example */}
                        <div className="p-4 bg-secondary/30 rounded-lg border border-border">
                          <h4 className="font-medium text-foreground mb-4">Timeline Example</h4>
                          <div className="p-4 bg-white rounded-lg border border-gray-200 max-w-xs">
                            <div className="flex items-center gap-2 mb-4">
                              <Zap className="w-4 h-4 text-primary" />
                              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                Thinking Process
                              </span>
                            </div>
                            <ActivityTimelineItem
                              icon={ShopifyIcon}
                              iconBg="true"
                              title="Searching orders"
                              subtitle="Q 12345678"
                            />
                            <ActivityTimelineItem
                              icon={ShopifyIcon}
                              iconBg="true"
                              title="Getting order"
                              subtitle="Order #12345678"
                            />
                            <ActivityTimelineItem
                              icon={ShopifyIcon}
                              iconBg="true"
                              title="Cancelling order"
                              subtitle="Order #12345678"
                              pulse={true}
                            />
                            <ActivityTimelineItem
                              icon={WilmoIcon}
                              iconBg="true"
                              title="Updating ticket"
                              subtitle="Ticket #52521 → Resolved"
                              isLast={true}
                            />
                          </div>
                          <CodeBlock code={`const activityEvents: ActivityEvent[] = [
  {
    id: 'search',
    title: 'Searching orders',
    subtitle: 'Q 12345678',
    icon: ShopifyIcon,
    iconBg: true,
    eventData: { /* order data */ }
  },
  {
    id: 'cancel',
    title: 'Cancelling order',
    subtitle: 'Order #12345678',
    icon: ShopifyIcon,
    iconBg: true,
    pulse: true, // Highlights this step
    eventData: { /* order data */ }
  },
]`} />
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Standard Channel Demos */}
                  <AccordionItem value="channel-demos" className="border border-border rounded-sm overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 hover:bg-secondary/30 hover:no-underline">
                      <div className="flex items-center gap-3 text-left">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">Standard Channel Demos</span>
                            <Badge>Chat</Badge>
                            <Badge>Email</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground font-normal mt-0.5">
                            The two main demos used in the Channels section on the product page
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-4 pt-4">
                        <div className="p-4 bg-secondary/50 rounded-sm border border-border">
                          <h4 className="font-medium text-foreground mb-2">Usage in ProductChannels</h4>
                          <p className="text-sm text-foreground/80 mb-3">
                            The product page (<code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">/product</code>) uses these two demos
                            in the Channels section. They&apos;re found in <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">components/product/product-channels.tsx</code>
                          </p>
                          <CodeBlock code={`// ProductChannels component switches between:
{activeChannel === "chat" ? (
  <ChatDemo height="580px" />
) : (
  <EmailDemo height="580px" />
)}`} />
                        </div>

                        {/* Nested Accordions for Channel Demos */}
                        <Accordion type="single" collapsible className="space-y-2 mt-4">
                          {/* Chat Demo */}
                          <AccordionItem value="chat-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">1. ChatDemo</span>
                                <Badge variant="secondary" className="text-xs">Real-time Chat</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Real-time chat interface showing order cancellation flow. Features:
                              </p>
                              <ul className="text-sm text-foreground/80 mb-4 space-y-1 list-disc list-inside">
                                <li>Customer message bubble</li>
                                <li>Thinking indicator with expandable activity</li>
                                <li>Agent response bubble</li>
                                <li>Side panel with step-by-step timeline</li>
                                <li>Clickable events that show detail popups</li>
                              </ul>
                              <div className="mb-4">
                                <ChatDemo height="500px" />
                              </div>
                              <CodeBlock code={`import { ChatDemo } from "@/components/demo"

// Default props use order cancellation scenario
<ChatDemo height="500px" />

// Custom scenario
<ChatDemo
  customerName="Anna"
  customerMessage="<p>Cancel my order #12345</p>"
  agentMessage="<p>Done! Refund in 3-5 days.</p>"
  expandedEvents={[/* events shown when expanded */]}
  activityEvents={[/* events in side panel */]}
  duration="97s"
  showAutopilot={true}
/>`} />
                            </AccordionContent>
                          </AccordionItem>

                          {/* Email Demo */}
                          <AccordionItem value="email-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">2. EmailDemo</span>
                                <Badge variant="secondary" className="text-xs">Email Workflow</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Email workflow with draft approval. Features:
                              </p>
                              <ul className="text-sm text-foreground/80 mb-4 space-y-1 list-disc list-inside">
                                <li>Customer email message</li>
                                <li>Thinking indicator</li>
                                <li>Approval card for ticket updates</li>
                                <li>Editable draft email composer</li>
                                <li>Side panel with investigation timeline</li>
                              </ul>
                              <div className="mb-4">
                                <EmailDemo height="550px" />
                              </div>
                              <CodeBlock code={`import { EmailDemo } from "@/components/demo"

// Default props use refund inquiry scenario
<EmailDemo height="550px" />

// Custom scenario
<EmailDemo
  customerName="Isabella"
  customerEmail="isabella@example.com"
  customerMessage="<p>When will I get my refund?</p>"
  ticketNumber="52847"
  ticketSubject="Refund inquiry"
  draftResponse="<p>Hi Isabella...</p>"
  activityEvents={[/* events in side panel */]}
  duration="1m 37s"
  language="English"
/>`} />
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Scenario Demos Section */}
                  <AccordionItem value="scenario-demos" className="border border-border rounded-sm overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 hover:bg-secondary/30 hover:no-underline">
                      <div className="flex items-center gap-3 text-left">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">Scenario Demos</span>
                            <Badge>9 Use Cases</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground font-normal mt-0.5">
                            Pre-built scenario components with chat/email variants for common use cases
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="space-y-4 pt-4">
                        <div className="p-4 bg-secondary/50 rounded-sm border border-border">
                          <h4 className="font-medium text-foreground mb-2">How Scenario Demos Work</h4>
                          <p className="text-sm text-foreground/80 mb-3">
                            Scenario demos are reusable components in <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">components/demo/scenarios.tsx</code>.
                            Each scenario supports both <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">chat</code> and <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">email</code> variants via a single prop.
                          </p>
                          <CodeBlock code={`import {
  OrderTrackingDemo, ReturnDemo, RefundDemo,
  ProductQuestionsDemo, CancellationDemo, HandoverDemo,
  MultilingualDemo, OrderEditDemo, InStockDemo
} from '@/components/demo/scenarios'

// Use with variant prop
<OrderTrackingDemo variant="chat" height="500px" />
<OrderTrackingDemo variant="email" height="550px" />`} />
                        </div>

                        {/* Nested Accordions for all Scenario Demos */}
                        <Accordion type="single" collapsible className="space-y-2 mt-4">
                          {/* 1. Order Tracking */}
                          <AccordionItem value="order-tracking-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">1. Order Tracking</span>
                                <Badge variant="secondary" className="text-xs">WISMO</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Customer asks &quot;where is my order&quot;. Features tracking timeline and carrier info.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <OrderTrackingDemo variant="chat" height="350px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <OrderTrackingDemo variant="email" height="350px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 2. Returns */}
                          <AccordionItem value="return-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">2. Returns</span>
                                <Badge variant="secondary" className="text-xs">Label Generation</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Return request with return label. Features policy check and label generation.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <ReturnDemo variant="chat" height="350px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <ReturnDemo variant="email" height="350px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 3. Refunds */}
                          <AccordionItem value="refund-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">3. Refunds</span>
                                <Badge variant="secondary" className="text-xs">Shopify</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Simple Shopify refund (duplicate charge). Features payment check and refund processing.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <RefundDemo variant="chat" height="350px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <RefundDemo variant="email" height="350px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 4. Product Questions */}
                          <AccordionItem value="product-questions-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">4. Product Questions</span>
                                <Badge variant="secondary" className="text-xs">Pre-sales</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Sizing, compatibility, stock questions. Features product lookup and size guide.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <ProductQuestionsDemo variant="chat" height="350px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <ProductQuestionsDemo variant="email" height="350px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 5. Cancellations */}
                          <AccordionItem value="cancellation-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">5. Cancellations</span>
                                <Badge variant="secondary" className="text-xs">Order Cancel</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Order cancellation request. Features order lookup, cancellation, and refund.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <CancellationDemo variant="chat" height="350px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <CancellationDemo variant="email" height="350px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 6. Handover to Human */}
                          <AccordionItem value="handover-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">6. Handover to Human</span>
                                <Badge variant="secondary" className="text-xs">Escalation</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Escalation requiring human approval. Features ApprovalCard and DraftComposer.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <HandoverDemo variant="chat" height="400px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <HandoverDemo variant="email" height="400px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 7. Multilingual */}
                          <AccordionItem value="multilingual-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">7. Multilingual</span>
                                <Badge variant="secondary" className="text-xs">German</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                German customer inquiry. Features language detection and response in German.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <MultilingualDemo variant="chat" height="350px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <MultilingualDemo variant="email" height="350px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 8. Order Edit */}
                          <AccordionItem value="order-edit-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">8. Order Edit</span>
                                <Badge variant="secondary" className="text-xs">Address Change</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Change delivery address. Features order verification and address update.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <OrderEditDemo variant="chat" height="350px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <OrderEditDemo variant="email" height="350px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 9. In Stock */}
                          <AccordionItem value="in-stock-demo" className="border border-border rounded-sm overflow-hidden">
                            <AccordionTrigger className="px-4 py-3 hover:bg-secondary/30 hover:no-underline text-sm">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-foreground">9. In Stock Question</span>
                                <Badge variant="secondary" className="text-xs">Inventory</Badge>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-4">
                              <p className="text-sm text-foreground/80 mb-4">
                                Product availability inquiry. Features inventory check and restock info.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Chat variant</span>
                                  <InStockDemo variant="chat" height="350px" />
                                </div>
                                <div>
                                  <span className="text-xs text-foreground/60 mb-2 block">Email variant</span>
                                  <InStockDemo variant="email" height="350px" />
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* File Structure Section */}
                  <AccordionItem value="file-structure" className="border border-border rounded-sm overflow-hidden">
                    <AccordionTrigger className="px-6 py-4 hover:bg-secondary/30 hover:no-underline">
                      <div className="flex items-center gap-3 text-left">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">File Structure</span>
                            <Badge variant="outline">Reference</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground font-normal mt-0.5">
                            Overview of all demo-related files and their purposes
                          </p>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-6">
                      <div className="pt-4">
                        <div className="rounded-sm border border-border overflow-hidden">
                          <table className="w-full text-sm">
                            <thead className="bg-secondary/50">
                              <tr>
                                <th className="text-left px-4 py-2 font-medium text-foreground">File</th>
                                <th className="text-left px-4 py-2 font-medium text-foreground">Purpose</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                              <tr>
                                <td className="px-4 py-3"><code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">types.ts</code></td>
                                <td className="px-4 py-3 text-foreground/80">Type definitions (EventType, EventData, ActivityEvent, Message, Ticket, Scenario)</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3"><code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">event-cards.tsx</code></td>
                                <td className="px-4 py-3 text-foreground/80">Event card components (Order, Customer, Tracking, Ticket, Generic) + icon helpers</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3"><code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">shared.tsx</code></td>
                                <td className="px-4 py-3 text-foreground/80">Shared UI (BrowserChrome, Bubbles, ThinkingIndicator, Timeline, ApprovalCard, Step Cards)</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3"><code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">chat-demo.tsx</code></td>
                                <td className="px-4 py-3 text-foreground/80">ChatDemo component + pre-configured scenarios (OrderCancellation, TrackingInquiry)</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3"><code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">email-demo.tsx</code></td>
                                <td className="px-4 py-3 text-foreground/80">EmailDemo component + scenarios (RefundInquiry, OutOfStock, LateReturn)</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3"><code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">scenarios.tsx</code></td>
                                <td className="px-4 py-3 text-foreground/80">Reusable scenario demos with variant support (9 use cases)</td>
                              </tr>
                              <tr>
                                <td className="px-4 py-3"><code className="text-xs bg-muted px-1.5 py-0.5 rounded font-semibold">index.ts</code></td>
                                <td className="px-4 py-3 text-foreground/80">Export barrel file for easy importing</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>

                        <div className="mt-6 p-4 bg-secondary/50 rounded-sm border border-border">
                          <h4 className="font-medium text-foreground mb-2">Import Pattern</h4>
                          <CodeBlock code={`// Import from the barrel file
import {
  // Base demos
  ChatDemo,
  EmailDemo,

  // Scenario demos (support both chat and email variants)
  OrderTrackingDemo, ReturnDemo, RefundDemo,
  ProductQuestionsDemo, CancellationDemo, HandoverDemo,
  MultilingualDemo, OrderEditDemo, InStockDemo,

  // Event cards
  OrderEventCard, CustomerEventCard, TrackingEventCard,
  TicketEventCard, GenericEventCard,

  // Shared UI
  BrowserChrome, CustomerBubble, AgentBubble,
  DraftEmailComposer, DraftChatComposer, ApprovalCard,

  // Step Cards
  SimpleStepCard, TrackingStepCard, OrderStepCard,
  CustomerStepCard, RefundStepCard, CancellationStepCard,
  ReturnStepCard, GenericStepCard,
} from "@/components/demo"

// Or import types
import type { EventData, ActivityEvent, DemoVariant } from "@/components/demo/types"`} />
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </TooltipProvider>
  )
}
