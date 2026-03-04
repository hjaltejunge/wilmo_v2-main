# CLAUDE.MD - Wilmo Project Guide

This is the AI-powered customer support platform for e-commerce, built with Next.js and React.

## Project Overview

**Wilmo** is an AI customer support platform designed for e-commerce businesses. The platform automates customer support through AI agents, providing intelligent responses and integrations with e-commerce platforms.

## Tech Stack 

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 with OKLCH color space
- **UI Components**: Radix UI primitives with shadcn/ui patterns
- **Animations**: Framer Motion
- **Fonts**: Inter (body), Playfair Display (headings)

## Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
wilmo_v2/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles & CSS variables
│   ├── about/              # About page
│   ├── academy/            # Academy page
│   ├── api/                # API routes
│   ├── brand/              # Brand assets page
│   ├── cases/              # Case studies
│   ├── channels/           # Channels page
│   ├── contact/            # Contact page
│   ├── demo/               # Demo page
│   ├── integrations/       # Integrations page
│   ├── investors/          # Investor decks
│   ├── press/              # Press/news page
│   ├── preview/            # Preview pages
│   ├── pricing/            # Pricing page
│   ├── privacy/            # Privacy policy
│   ├── product/            # Product page
│   ├── showcase/           # Showcase (slides, components, marketing)
│   └── terms/              # Terms of service
├── components/             # React components
│   ├── ui/                 # Base UI components (shadcn/ui style)
│   ├── about/              # About page components
│   ├── academy/            # Academy components
│   ├── brand/              # Brand page components
│   ├── case/               # Case study components
│   ├── case-studies/       # Case studies components
│   ├── channels/           # Channels components
│   ├── contact/            # Contact components
│   ├── demo/               # Demo components
│   ├── features/           # Feature components
│   ├── home/               # Homepage sections
│   ├── integrations/       # Integration components
│   ├── patterns/           # Reusable pattern components
│   ├── press/              # Press components
│   ├── pricing/            # Pricing components
│   ├── product/            # Product components
│   ├── seo/                # SEO components
│   ├── showcase/           # Showcase & investor slides
│   ├── navigation.tsx      # Site navigation
│   ├── footer.tsx          # Site footer
│   └── theme-provider.tsx  # Theme provider
├── content/                # Content files
│   ├── guides/             # Guide content
│   └── news/               # News/press content
├── hooks/                  # Custom React hooks
├── lib/                    # Utility functions
├── public/                 # Static assets
├── scripts/                # Build & generation scripts
└── documentation/          # Project documentation
    └── designspec.md       # Design system specification
```

---

## Design System

The Wilmo design system follows a **brutalist-inspired, elegant aesthetic**.

### Design Philosophy

- **Sharp, geometric forms** with minimal border radius (`rounded-sm` = 0.25rem)
- **Structured layouts** using borders and grids
- **Serif typography** for headings (Playfair Display)
- **Sans-serif** for body text (Inter)
- **Refined teal color palette**
- **Subtle animations** that enhance without distracting
- **Generous whitespace**

### Color System (OKLCH)

#### Light Mode
```css
--background: oklch(0.985 0.002 80)    /* Near-white warm background */
--foreground: oklch(0.12 0.01 250)     /* Dark text */
--primary: oklch(0.45 0.12 175)        /* Refined teal */
--primary-foreground: oklch(0.99 0 0)  /* White text on primary */
--secondary: oklch(0.96 0.003 80)      /* Light warm gray */
--muted: oklch(0.95 0.003 80)          /* Muted backgrounds */
--muted-foreground: oklch(0.45 0.01 250)
--border: oklch(0.9 0.003 80)          /* Subtle borders */
--card: oklch(1 0 0)                   /* Pure white cards */
```

#### Dark Mode
```css
--background: oklch(0.1 0.015 250)
--foreground: oklch(0.95 0.002 80)
--primary: oklch(0.55 0.12 175)        /* Lighter teal */
--card: oklch(0.14 0.015 250)
--border: oklch(0.25 0.015 250)
```

#### Color Usage
- `text-primary`, `bg-primary` - CTAs, highlights, key interactive elements
- `text-muted-foreground` - Secondary text, descriptions
- `border-border` - Structural separation, card edges
- `bg-secondary` - Background variations, hover states
- `bg-primary/10`, `text-primary/80` - Subtle highlights with opacity

### Typography

#### Font Families
```css
--font-sans: "Inter", system-ui, sans-serif
--font-serif: "Playfair Display", Georgia, serif
```

#### Typography Scale

**Headings (Serif - Playfair Display)**:
- H1 Hero: `text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight`
- H2 Section: `text-3xl sm:text-4xl font-serif font-medium tracking-tight`
- H3 Subsection: `text-lg font-semibold` or `text-base font-semibold`

**Body Text (Sans-serif - Inter)**:
- Large: `text-lg text-muted-foreground leading-relaxed`
- Body: `text-sm` or `text-base`
- Small: `text-xs text-muted-foreground`

**Special Patterns**:
- Section Labels: `text-sm font-medium text-primary uppercase tracking-wider`
- Badges: `text-xs font-medium`

### Spacing & Layout

#### Container
```tsx
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
```

#### Section Spacing
- Standard: `py-24 lg:py-32`
- Compact: `py-16` or `py-12`
- Hero: `pt-32 pb-16 lg:pt-40 lg:pb-20` (accounts for 56px nav)

#### Internal Spacing
- Card padding: `p-6 lg:p-8`
- Grid gaps: `gap-0` (border-connected), `gap-5` (separated)

### Borders

- Standard: `border border-border`
- Radius: `rounded-sm` (0.25rem) - minimal, sharp corners
- Dashed: `border-dashed border-border`

#### Grid Border Pattern
```tsx
<div className="grid md:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden">
  {items.map((item, i) => (
    <div className={`p-6 ${i < 2 ? "md:border-r border-border" : ""}`}>
      {/* Content */}
    </div>
  ))}
</div>
```

### Component Patterns

#### Hero Section
```tsx
<section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="text-center max-w-3xl mx-auto">
      <span className="text-sm font-medium text-primary uppercase tracking-wider">Category</span>
      <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight">
        Headline <span className="text-primary">Highlight</span>
      </h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">Description</p>
    </div>
  </div>
</section>
```

#### Section Header
```tsx
<div className="max-w-2xl">
  <span className="text-sm font-medium text-primary uppercase tracking-wider">Category</span>
  <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight">Title</h2>
</div>
```

#### Standard Card
```tsx
<div className="p-6 lg:p-8 bg-card border border-border rounded-sm">
  {/* Content */}
</div>
```

#### Card with Icon
```tsx
<div className="flex items-start gap-4">
  <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
    <Icon className="w-5 h-5 text-primary" />
  </div>
  <div>
    <h3 className="text-base font-semibold text-foreground">Title</h3>
    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">Description</p>
  </div>
</div>
```

### Buttons

Use the `Button` component from `components/ui/button.tsx`.

```tsx
import { Button } from "@/components/ui/button"
```

**Variants** (9 total):
- `primary` / `default` - Main CTA
- `secondary` - Secondary action
- `outline` - Outlined style
- `ghost` - Minimal, hover-only
- `destructive` - Danger actions
- `link` - Text link style
- `cta-primary` - White button for dark CTA sections
- `cta-outline` - Outline for dark sections

**Sizes** (7 total):
- `sm` (h-8 px-3) - Small
- `md` (h-10 px-6) - Medium
- `lg` (h-12 px-8) - Large
- `default` (h-9 px-4) - Standard
- `icon` (size-10) - Square icon button
- `icon-sm` (size-8) - Small icon button
- `icon-lg` (size-12) - Large icon button

```tsx
// Standard usage
<Button size="lg" className="gap-2">
  Get Started
  <ArrowRight className="w-4 h-4" />
</Button>

// Icon button
<Button variant="ghost" size="icon">
  <Menu className="h-5 w-5" />
</Button>

// Link as button
<Button asChild>
  <Link href="/pricing">View Pricing</Link>
</Button>
```

### Navigation

- Header: Fixed, 56px height (`h-14`), backdrop blur
- Logo: Square with `rounded-sm`, primary background

### Icons

- Sizes: `w-4 h-4` (small), `w-5 h-5` (medium), `w-6 h-6` (large)
- Container: `w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center`

### Animations

- Fade up: `animate-fade-up`
- Stagger: `stagger-1` through `stagger-5` (0.1s - 0.5s delays)
- Scale: `animate-scale-in`

For complex animations, use Framer Motion:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.1 }}
>
```

### Responsive Breakpoints

- Mobile: Default (0px+)
- Tablet: `sm:` (640px+)
- Desktop: `md:` (768px+)
- Large: `lg:` (1024px+)

---

## Implementation Checklist

When creating new components:

- [ ] Use correct color tokens (`text-primary`, `bg-card`, etc.)
- [ ] Serif for headings (`font-serif`), sans for body
- [ ] Consistent spacing (4px increments)
- [ ] Borders use `border-border` and `rounded-sm`
- [ ] Apply responsive breakpoints
- [ ] Animations are subtle
- [ ] Icons use consistent sizing
- [ ] Use `Button` component from `components/ui/button`
- [ ] Grid layouts use border pattern
- [ ] Sections use `py-24 lg:py-32`
- [ ] Container uses `max-w-7xl` with responsive padding

---

## Quick Reference Classes

**Hero Headline**:
```
text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground
```

**Section Header**:
```
text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground
```

**Section Label**:
```
text-sm font-medium text-primary uppercase tracking-wider
```

**Body Text**:
```
text-lg text-muted-foreground leading-relaxed
```

**Card Container**:
```
p-6 lg:p-8 bg-card border border-border rounded-sm
```

**Grid Container**:
```
grid md:grid-cols-2 gap-0 border border-border rounded-sm overflow-hidden
```

**Standard Section**:
```
py-24 lg:py-32 border-t border-border
```

---

## Pre-Completion Checklist

**Before you say you're done with any task, you MUST run through the following checklist and confirm each item is complete:**

### 1. Build Check
```bash
npm run build
```
- Verify the project builds successfully without errors

### 2. TypeScript Check
```bash
npx tsc --noEmit
```
- Run TypeScript compilation to ensure there are no type errors

### 3. ESLint
```bash
npm run lint
```
- Run ESLint to check for code style and quality issues

**Once you've confirmed all three checks pass, let me know you're done. If any check fails, fix the issues and rerun the checks until they all pass.**

### Important Notes:
- **DO NOT** skip these checks even if "it looks correct"
- If Google Fonts errors occur during build (403/TLS errors), this is a sandbox network issue - the build would pass in production
- Functions (like Lucide icons) cannot be passed directly to Client Components - use string identifiers or wrapper components instead
- Always rebase from main before finalizing changes: `git fetch origin main && git rebase origin/main`

---

## Company Information

### Team

There are five team members at Wilmo:

1. **Villads Leth** - Founder & CEO
   - Image: `/public/assets/team/villads-leth.webp`
   - LinkedIn: https://www.linkedin.com/in/villads-leth/

2. **Albert Overgaard** - Founding Sales
   - Image: `/public/assets/team/albert-overgaard.webp`
   - LinkedIn: https://www.linkedin.com/in/albert-overgaard-62a90630a/

3. **Magnus Søndergaard** - Account Executive
   - Image: `/public/assets/team/magnus-sondergaard.jpeg`
   - LinkedIn: https://www.linkedin.com/in/magnuss%C3%B8ndergaard/

4. **Lasse Osmann** - Sales & Content
   - Image: `/public/assets/team/lasse-osmann.jpeg`
   - LinkedIn: https://www.linkedin.com/in/lasse-osmann-1b6ab9243/

5. **Lasse Markussen** - Sales Development
   - Image: `/public/assets/team/lasse-markussen.jpeg`
   - LinkedIn: https://www.linkedin.com/in/lasse-markussen-a60724291/

6. **Hjalte Junge** - Growth
   - Image: `/public/assets/team/hjalte.png`
   - LinkedIn: https://www.linkedin.com/in/hjalte-junge/

### Brand Assets

- **Logo**: `/public/wilmo-logo.png` - The main Wilmo logo (used in demo previews, ApprovalCard, etc.)
- **OG Image**: `/public/og-image.png` and `/public/og-image.svg` - Open Graph social sharing images

### Company Details

- **Name**: Wilmo
- **Website**: https://wilmo.ai
- **Email**: hello@wilmo.ai
- **Founded**: 2024
- **Mission**: "By 2030, no humans should work in customer support."
- **Tagline**: "AI Customer Support for Ecommerce"

---

## Investor Slides System

The investor slides showcase is a library system that allows creating and viewing custom slide presentations.

### Architecture

```
/showcase/slides          → Library page (select and browse slides)
/showcase/slides/view     → Viewer page (displays selected slides via query params)
```

### Adding a New Slide

To add a new slide to the library:

1. **Create the slide component** in `/components/showcase/slides/`:
   ```
   /components/showcase/slides/your-slide-name.tsx
   ```

   Follow the existing pattern:
   ```tsx
   "use client"

   import { motion } from "framer-motion"
   // ... other imports

   export function YourSlideName() {
     return (
       <section className="min-h-screen flex flex-col justify-center py-24 lg:py-32 bg-background">
         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
           {/* Slide content */}
         </div>
       </section>
     )
   }
   ```

2. **Export the component** from `/components/showcase/slides/index.ts`:
   ```tsx
   export { YourSlideName } from "./your-slide-name"
   ```

3. **Register the slide** in `/lib/slides-registry.ts`:
   ```tsx
   import { YourSlideName } from "@/components/showcase/slides"

   // Add to slidesRegistry array:
   {
     id: "your-slide-id",        // URL-safe ID (used in query params)
     title: "Your Slide",        // Display title
     description: "Brief description of the slide content",
     category: "solution",       // One of: intro, problem, solution, traction, business, team, closing
     component: YourSlideName,
   }
   ```

### Slide Categories

Slides are grouped by category in the library:

| Category   | Purpose                                      |
|------------|----------------------------------------------|
| `intro`    | Opening/title slides                         |
| `problem`  | Pain points and market problems              |
| `solution` | How Wilmo solves the problem                 |
| `traction` | Metrics, case studies, growth data           |
| `business` | Business model, pricing, market opportunity  |
| `team`     | Team members, advisors                       |
| `closing`  | CTA, contact information                     |
| `bridge`   | Bridge round investor deck                   |
| `internal` | Q1 2026 team presentation                    |
| `linkedin` | LinkedIn playbook slides                     |

### Slides File Structure

```
lib/
└── slides-registry.ts              # Slide metadata and helper functions

components/showcase/
├── index.ts                        # Main exports
├── slide-card.tsx                  # Thumbnail card with selection
├── slide-navigation.tsx            # Side navigation dots
├── slide-preview-modal.tsx         # Full-screen preview modal
├── display-ads.tsx                 # Display ad banners
├── downloadable-banner.tsx         # Downloadable banner component
├── email-templates.tsx             # Email template previews
├── facebook-banners.tsx            # Facebook banner components
├── instagram-banners.tsx           # Instagram banner components
├── investor-deck-viewer.tsx        # Investor deck viewer
├── knowledge-viewer.tsx            # Knowledge base viewer
├── linkedin-banners.tsx            # LinkedIn banner components
├── marketing-hero.tsx              # Marketing hero section
├── twitter-banners.tsx             # Twitter banner components
├── wilmo-logo.tsx                  # Logo component
└── slides/
    ├── index.ts                    # Slide component exports
    │   # Investor Deck
    ├── title-slide.tsx
    ├── problem-slide.tsx
    ├── solution-slide.tsx
    ├── product-slide.tsx
    ├── traction-slide.tsx
    ├── market-slide.tsx
    ├── business-model-slide.tsx
    ├── team-slide.tsx
    ├── contact-slide.tsx
    │   # Bridge Round Deck
    ├── bridge-title-slide.tsx
    ├── bridge-traction-slide.tsx
    ├── bridge-vision-slide.tsx
    ├── bridge-ask-slide.tsx
    │   # Q1 2026 Team Presentation
    ├── q1-title-slide.tsx
    ├── q1-start-slide.tsx
    ├── q1-today-slide.tsx
    ├── q1-pipeline-slide.tsx
    ├── q1-revenue-goal-slide.tsx
    ├── q1-product-roadblocks-slide.tsx
    ├── q1-product-targets-slide.tsx
    ├── q1-team-growth-slide.tsx
    ├── q1-financial-slide.tsx
    ├── q1-summary-slide.tsx
    │   # LinkedIn Playbook
    ├── linkedin-title-slide.tsx
    ├── linkedin-emotions-slide.tsx
    ├── linkedin-selfies-slide.tsx
    ├── linkedin-numbers-slide.tsx
    ├── linkedin-do-not-think-slide.tsx
    ├── linkedin-progress-slide.tsx
    ├── linkedin-tagging-slide.tsx
    ├── linkedin-news-first-slide.tsx
    ├── linkedin-checklist-slide.tsx
    └── linkedin-metrics-slide.tsx

app/showcase/slides/
├── layout.tsx                      # SEO metadata
├── page.tsx                        # Library overview page
└── view/
    ├── layout.tsx                  # Viewer metadata + Suspense
    └── page.tsx                    # Presentation viewer
```

### URL Format

Shareable presentation URLs use query parameters:
```
/showcase/slides/view?slides=title,problem,solution,traction,contact
```

The `slides` parameter is a comma-separated list of slide IDs.
