# Wilmo Design System Specification

This document serves as the definitive reference for the Wilmo design system. Use this guide to ensure consistency across all components and pages.

## Design Philosophy

The Wilmo design system follows a **brutalist-inspired, elegant aesthetic** that combines:

- **Sharp, geometric forms** with minimal border radius (`rounded-sm` = 0.25rem)
- **Structured layouts** using borders and grids
- **Serif typography** for headings (Playfair Display) to convey sophistication
- **Clean sans-serif** for body text (Inter) for readability
- **Refined color palette** with a teal primary color
- **Subtle animations** that enhance without distracting
- **Generous whitespace** for clarity and breathing room

The design balances **brutalist structure** (sharp edges, grid-based layouts, prominent borders) with **elegant refinement** (serif headings, sophisticated color palette, subtle interactions).

---

## Color System

### Primary Colors

The color system uses OKLCH color space for perceptual uniformity and better color manipulation.

#### Light Mode

```css
--background: oklch(0.985 0.002 80)        /* Near-white warm background */
--foreground: oklch(0.12 0.01 250)        /* Dark text */
--primary: oklch(0.45 0.12 175)           /* Refined teal - main brand color */
--primary-foreground: oklch(0.99 0 0)      /* White text on primary */
--secondary: oklch(0.96 0.003 80)         /* Light warm gray */
--secondary-foreground: oklch(0.2 0.01 250)
--muted: oklch(0.95 0.003 80)             /* Muted backgrounds */
--muted-foreground: oklch(0.45 0.01 250)   /* Secondary text */
--border: oklch(0.9 0.003 80)              /* Subtle borders */
--card: oklch(1 0 0)                       /* Pure white cards */
```

#### Dark Mode

```css
--background: oklch(0.1 0.015 250)         /* Dark background */
--foreground: oklch(0.95 0.002 80)         /* Light text */
--primary: oklch(0.55 0.12 175)            /* Lighter teal for dark mode */
--card: oklch(0.14 0.015 250)              /* Dark card background */
--border: oklch(0.25 0.015 250)            /* Visible borders in dark */
```

### Color Usage Guidelines

- **Primary (`text-primary`, `bg-primary`)**: Use for brand elements, CTAs, highlights, and key interactive elements
- **Muted (`text-muted-foreground`)**: Use for secondary text, descriptions, and less important information
- **Border (`border-border`)**: Use for structural separation, card edges, and section dividers
- **Secondary (`bg-secondary`)**: Use for subtle background variations and hover states

### Special Color Applications

- **Primary with opacity**: `bg-primary/10`, `bg-primary/5`, `text-primary/80` for subtle highlights
- **Status colors**:
  - Success states only: `bg-green-500/10 text-green-600` (checkmarks, resolved badges, completed status)
  - Popular badges: `bg-primary text-primary-foreground`

### Green Color Policy

**Important**: Do NOT use Tailwind green colors (`green-*`, `emerald-*`, `teal-*`) for brand or AI-related elements. Our brand color is the primary teal defined in the color system.

**Correct usage of green:**
- Success indicators (checkmarks, resolved status, completed actions)
- Browser chrome dots (red/yellow/green traffic lights)
- Semantic status badges (e.g., "Paid", "Delivered", "Online")

**Incorrect usage of green (use `primary` instead):**
- Autopilot indicators and badges → use `bg-primary`, `text-primary`, `bg-primary/10`
- AI thinking animations → use `bg-primary` for pulse effects
- Send/Approve buttons in AI workflows → use `bg-primary`
- Any brand-related green elements → use `primary` color tokens

**Examples:**
```tsx
// CORRECT - Autopilot badge
<span className="bg-primary/10 text-primary">Autopilot</span>

// CORRECT - AI thinking indicator
<div className="bg-primary rounded-full">
  <Sparkles className="text-white" />
</div>

// CORRECT - Success checkmark (semantic green is OK here)
<Check className="text-green-600" />

// INCORRECT - Don't use these for brand/AI elements
<span className="bg-emerald-500">Autopilot</span>  // Wrong
<span className="text-green-600">Autopilot</span>  // Wrong
```

---

## Typography

### Font Families

```css
--font-sans: "Inter", "Inter Fallback", system-ui, sans-serif
--font-serif: "Playfair Display", "Times New Roman", Georgia, serif
--font-mono: "JetBrains Mono", "Geist Mono", monospace
```

### Typography Scale

#### Headings (Serif - Playfair Display)

- **H1 (Hero)**: `text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight`
  - Used for: Page hero headlines
  - Line height: `leading-[1.1]` for tight, impactful headlines
  
- **H2 (Section)**: `text-3xl sm:text-4xl font-serif font-medium tracking-tight`
  - Used for: Section headers, major content divisions
  
- **H3 (Subsection)**: `text-lg font-semibold` or `text-base font-semibold`
  - Used for: Card titles, feature names, subsection headers

#### Body Text (Sans-serif - Inter)

- **Large Body**: `text-lg text-muted-foreground leading-relaxed`
  - Used for: Hero subheadlines, important descriptions
  
- **Body**: `text-sm` or `text-base`
  - Used for: Standard paragraph text, descriptions
  
- **Small Text**: `text-xs text-muted-foreground`
  - Used for: Captions, metadata, fine print

#### Special Typography Patterns

- **Section Labels**: `text-sm font-medium text-primary uppercase tracking-wider`
  - Used for: Section category labels (e.g., "Platform", "Process", "Pricing")
  
- **Badges**: `text-xs font-medium` or `text-[10px] font-medium uppercase tracking-wider`
  - Used for: Status indicators, popular badges, small labels

### Typography Guidelines

1. **Headings always use serif font** (`font-serif`) for elegance
2. **Body text always uses sans-serif** (`font-sans`) for readability
3. **Use `tracking-tight`** on large headings for modern, compact feel
4. **Use `leading-relaxed`** on body text for comfortable reading
5. **Muted text** (`text-muted-foreground`) for secondary information
6. **Uppercase labels** use `tracking-wider` for letter spacing

---

## Spacing & Layout

### Container System

All content is contained within:

```tsx
<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
  {/* Content */}
</div>
```

- **Max width**: `max-w-7xl` (1280px)
- **Horizontal padding**: 
  - Mobile: `px-4` (16px)
  - Tablet: `sm:px-6` (24px)
  - Desktop: `lg:px-8` (32px)

### Section Spacing

- **Standard section**: `py-24 lg:py-32`
  - Mobile: 96px vertical padding
  - Desktop: 128px vertical padding
  
- **Compact section**: `py-16` or `py-12`
  - Used for: Logo clouds, smaller content blocks
  
- **Hero sections**: `pt-28 pb-16 lg:pt-36 lg:pb-24` or `pt-32 pb-16 lg:pt-40 lg:pb-20`
  - Extra top padding accounts for fixed navigation (56px height)

### Internal Spacing

- **Between elements**: `gap-3`, `gap-4`, `gap-6`, `gap-8`
- **Card padding**: `p-6 lg:p-8` (24px mobile, 32px desktop)
- **Grid gaps**: `gap-0` for border-connected grids, `gap-5` for separated items
- **Text spacing**: `mt-3`, `mt-4`, `mt-6`, `mt-8` for vertical rhythm

### Spacing Guidelines

1. **Use consistent spacing scale**: 4px increments (Tailwind default)
2. **Larger spacing** for major sections (24-32px)
3. **Tighter spacing** for related elements (12-16px)
4. **Responsive spacing**: Increase on larger screens (`lg:py-32`)

---

## Borders & Dividers

### Border Styles

- **Standard border**: `border border-border`
- **Border radius**: `rounded-sm` (0.25rem) - minimal, sharp corners
- **Dashed borders**: `border-dashed border-border` for decorative separators

### Border Patterns

#### Grid Borders (Brutalist Grid System)

```tsx
<div className="grid md:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden">
  {items.map((item, i) => (
    <div 
      key={i}
      className={`p-6 ${i < 2 ? "md:border-r border-border" : ""}`}
    >
      {/* Content */}
    </div>
  ))}
</div>
```

**Pattern**: 
- Outer container has `border border-border rounded-sm`
- Internal items use conditional borders: `i < n-1 ? "md:border-r" : ""`
- Use `overflow-hidden` to clip rounded corners properly

#### Section Dividers

- **Top border**: `border-t border-border` (separates sections)
- **Bottom border**: `border-b border-border` (within sections)
- **Dashed separators**: `border-t border-dashed border-border` (decorative)

### Border Guidelines

1. **Always use `border-border`** for consistency
2. **Minimal radius** (`rounded-sm`) maintains brutalist aesthetic
3. **Grid borders** create structured, organized layouts
4. **Conditional borders** prevent double borders at edges

---

## Component Patterns

### Hero Sections

**Structure**:
```tsx
<section className="pt-32 pb-16 lg:pt-40 lg:pb-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="text-center max-w-3xl mx-auto">
      {/* Badge/Label */}
      <span className="text-sm font-medium text-primary uppercase tracking-wider">
        Category
      </span>
      
      {/* Headline */}
      <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight text-foreground text-balance">
        Main Headline
        <br />
        <span className="text-primary">Highlighted Text</span>
      </h1>
      
      {/* Subheadline */}
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
        Description text
      </p>
      
      {/* CTAs */}
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        {/* Buttons */}
      </div>
    </div>
  </div>
</section>
```

**Key Elements**:
- Centered layout with `max-w-3xl` constraint
- Optional badge/label at top
- Large serif headline with optional primary color highlight
- Descriptive subheadline
- CTA buttons below
- **No entrance animations** - Hero sections should render immediately without fade-in, slide-up, or other entrance animations. This ensures fast perceived load times and avoids repetitive animation patterns across pages.

### Feature/Content Grids

**2-Column Grid Pattern**:
```tsx
<div className="grid md:grid-cols-2 gap-0 border border-border rounded-sm">
  {features.map((feature, i) => (
    <div
      key={i}
      className={`p-6 lg:p-8 ${
        i % 2 === 0 ? "md:border-r border-border" : ""
      } ${i < features.length - 2 ? "border-b border-border" : ""}`}
    >
      {/* Content */}
    </div>
  ))}
</div>
```

**3-Column Grid Pattern**:
```tsx
<div className="grid md:grid-cols-3 gap-0 border border-border rounded-sm overflow-hidden">
  {items.map((item, i) => (
    <div
      key={i}
      className={`p-6 ${i < 2 ? "md:border-r border-border" : ""}`}
    >
      {/* Content */}
    </div>
  ))}
</div>
```

**4-Column Grid Pattern**:
```tsx
<div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-border rounded-sm overflow-hidden">
  {items.map((item, i) => (
    <div
      key={i}
      className={`p-5 ${
        (i + 1) % 4 !== 0 ? "lg:border-r border-border" : ""
      } ${
        (i + 1) % 2 !== 0 ? "sm:border-r lg:border-r-0 border-border" : ""
      } ${
        i < items.length - 4 ? "lg:border-b border-border" : ""
      }`}
    >
      {/* Content */}
    </div>
  ))}
</div>
```

### Section Headers

**Standard Pattern**:
```tsx
<div className="max-w-2xl">
  <span className="text-sm font-medium text-primary uppercase tracking-wider">
    Category
  </span>
  <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-medium tracking-tight text-foreground">
    Section Title
  </h2>
</div>
```

### Cards

**Standard Card**:
```tsx
<div className="p-6 lg:p-8 bg-card border border-border rounded-sm">
  {/* Content */}
</div>
```

#### Card Height Alignment

**Cards in the same row must always have equal heights**, with internal elements aligned consistently. This creates visual harmony and a professional, structured appearance.

**Recommended: CSS Subgrid Approach**

Use CSS Subgrid to align ALL internal sections across cards. This is superior to flexbox because it aligns every row (header, content, footer) with its counterpart in adjacent cards, not just the footer.

1. **Define row structure on parent grid**, then use `grid-rows-subgrid` on cards:
```tsx
{/* Parent grid defines the row template for all internal sections */}
<div className="grid md:grid-cols-3 grid-rows-[repeat(4,auto)] gap-0 border border-border rounded-sm overflow-hidden">
  {cards.map((card, i) => (
    <div
      key={i}
      className={`p-6 grid grid-rows-subgrid row-span-4 ${
        i < cards.length - 1 ? "md:border-r border-border" : ""
      }`}
    >
      {/* Each child becomes a subgrid row */}
      <div>{/* Header section */}</div>
      <div>{/* Price/subtitle section */}</div>
      <div>{/* Features/content section */}</div>
      <div className="self-end">{/* CTA/footer - use self-end to align to bottom */}</div>
    </div>
  ))}
</div>
```

2. **Example with 4 sections** (header, price, features, CTA):
```tsx
<div className="grid md:grid-cols-2 lg:grid-cols-4 grid-rows-[repeat(4,auto)] gap-0 border border-border rounded-sm overflow-hidden">
  {plans.map((plan, i) => (
    <div
      key={plan.name}
      className={`p-6 lg:p-8 grid grid-rows-subgrid row-span-4 ${
        i < 3 ? "lg:border-r border-border" : ""
      }`}
    >
      {/* Row 1: Header */}
      <div>
        <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
      </div>

      {/* Row 2: Price */}
      <div className="mt-6">
        <span className="text-4xl font-bold text-foreground">{plan.price}</span>
        <span className="text-muted-foreground text-sm">/ month</span>
      </div>

      {/* Row 3: Features */}
      <ul className="mt-6 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            {feature}
          </li>
        ))}
      </ul>

      {/* Row 4: CTA - self-end aligns button to bottom of its row */}
      <div className="mt-8 self-end">
        <Button className="w-full">{plan.cta}</Button>
      </div>
    </div>
  ))}
</div>
```

**Key Classes for Subgrid**:
- `grid-rows-[repeat(N,auto)]` - Parent defines N rows with automatic height
- `grid-rows-subgrid` - Card inherits parent's row structure
- `row-span-N` - Card spans N rows (must match parent's row count)
- `self-end` - Aligns element to bottom of its grid row (for CTAs/footers)

**Fallback: Flexbox Approach**

For simpler cards where only the footer needs alignment (not internal sections), use flexbox:

```tsx
<div className="grid md:grid-cols-3 gap-6">
  {cards.map((card, i) => (
    <div key={i} className="h-full flex flex-col p-6 bg-card border border-border rounded-sm">
      <h3 className="text-base font-semibold text-foreground">Title</h3>
      <p className="mt-2 text-sm text-muted-foreground flex-grow">
        Description that varies in length.
      </p>
      <div className="mt-4 pt-4 border-t border-border">
        <Button size="sm">Action</Button>
      </div>
    </div>
  ))}
</div>
```

**Key Classes for Flexbox**:
- `h-full` - Card stretches to fill grid cell height
- `flex flex-col` - Enables vertical flex layout
- `flex-grow` - Element expands to fill available space
- `mt-auto` - Pushes element to bottom (alternative to flex-grow)

**Card with Icon**:
```tsx
<div className="flex items-start gap-4">
  <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center shrink-0">
    <Icon className="w-5 h-5 text-primary" />
  </div>
  <div>
    <h3 className="text-base font-semibold text-foreground">Title</h3>
    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
      Description
    </p>
  </div>
</div>
```

### Badges & Labels

**Status Badge**:
```tsx
<span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-xs font-medium">
  Popular
</span>
```

**Small Badge**:
```tsx
<span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-medium">
  Label
</span>
```

**Animated Badge (Hero)**:
```tsx
<div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-secondary border border-border text-sm font-medium">
  <span className="relative flex h-1.5 w-1.5">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
  </span>
  <span className="text-muted-foreground">Now automating</span>
  <span className="text-foreground font-semibold">42%</span>
</div>
```

---

## Buttons & Interactive Elements

### Button Component

The primary button component from `components/ui/button.tsx` with distinctive brutalist styling. Built with CVA (class-variance-authority) and Radix UI Slot for the `asChild` pattern.

**Import**:
```tsx
import { Button } from "@/components/ui/button"
```

**Variants** (9 total):
- `primary` / `default`: `bg-primary text-primary-foreground` - Main CTA with brutalist styling
- `secondary`: `bg-secondary text-secondary-foreground` - Secondary action
- `outline`: `border border-border bg-transparent` - Outlined style
- `ghost`: `hover:bg-secondary/80` - Minimal, hover-only background
- `destructive`: `bg-destructive text-white` - Danger actions (delete, remove)
- `link`: `text-primary underline-offset-4 hover:underline` - Text link style
- `cta-primary`: `bg-white text-primary` - For dark/primary CTA sections
- `cta-outline`: `border border-white/30 text-primary-foreground` - Outline for dark sections

**Sizes** (7 total):
- `sm`: `h-8 px-3 text-sm` - Small buttons
- `md`: `h-10 px-6 text-sm` - Medium buttons
- `lg`: `h-12 px-8 text-base` - Large buttons
- `default`: `h-9 px-4 py-2` - Standard size
- `icon`: `size-10` - Square icon button
- `icon-sm`: `size-8` - Small square icon button
- `icon-lg`: `size-12` - Large square icon button

**Usage Examples**:
```tsx
// Standard button
<Button size="lg" className="gap-2">
  Get Started
  <ArrowRight className="w-4 h-4" />
</Button>

// Destructive action
<Button variant="destructive">Delete</Button>

// Icon button
<Button variant="ghost" size="icon">
  <Menu className="h-5 w-5" />
</Button>

// Link as button (using asChild)
<Button asChild>
  <Link href="/pricing">View Pricing</Link>
</Button>

// CTA section buttons (on primary background)
<Button variant="cta-primary">Get Started</Button>
<Button variant="cta-outline">Learn More</Button>
```

### Button Styling Details

The buttons use custom CSS classes for brutalist effect:

- **`.btn-brutalist`**: Inset shadow with top light effect for filled buttons
  - Subtle white highlight at top
  - Smooth 0.2s transition
  - Enhanced effect on hover
  - Pressed effect on active state

- **`.btn-brutalist-outline`**: Lighter inset shadow for outline/secondary buttons

All buttons share:
- `rounded-sm` (0.25rem) for sharp, brutalist corners
- Focus ring: `focus-visible:ring-2 focus-visible:ring-ring`
- Disabled states: `disabled:opacity-50 disabled:pointer-events-none`
- Automatic SVG sizing: icons without explicit size get `size-4`

### Link Styling

**Navigation Links**:
```tsx
<Link className="px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
  Label
</Link>
```

**Footer Links**:
```tsx
<Link className="text-sm text-muted-foreground hover:text-foreground transition-colors">
  Label
</Link>
```

### Interactive States

- **Hover**: Always use `transition-colors` for smooth color changes
- **Active**: Buttons use `btn-brutalist:active` for pressed effect
- **Focus**: `focus-visible:ring-2 focus-visible:ring-ring` for accessibility

---

## Navigation

### Header Structure

```tsx
<header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
  <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="flex h-14 items-center justify-between">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-sm bg-primary">
          <span className="text-xs font-bold text-primary-foreground">W</span>
        </div>
        <span className="text-lg font-serif font-medium text-foreground tracking-tight">Wilmo</span>
      </Link>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex md:items-center md:gap-0.5">
        {/* Links */}
      </div>
      
      {/* CTA Buttons */}
      <div className="hidden md:flex md:items-center md:gap-2">
        {/* Buttons */}
      </div>
    </div>
  </nav>
</header>
```

**Key Features**:
- Fixed positioning with backdrop blur
- Height: `h-14` (56px)
- Logo: Square with rounded-sm corners, primary background
- Navigation links: Muted text, hover to foreground
- Mobile menu: Collapsible with animation

### Footer Structure

```tsx
<footer className="border-t border-border bg-card">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="py-12 lg:py-16">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
        {/* Brand Column */}
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          {/* Logo & Description */}
        </div>
        
        {/* Link Columns */}
        <div>
          <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">
            Category
          </h3>
          <ul className="mt-4 space-y-2.5">
            {/* Links */}
          </ul>
        </div>
      </div>
    </div>
    
    {/* Bottom Bar */}
    <div className="border-t border-border py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
      {/* Copyright & Social */}
    </div>
  </div>
</footer>
```

---

## CTA Sections

### Primary CTA Pattern

```tsx
<section className="py-24 lg:py-32">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <div className="relative rounded-sm border border-primary bg-primary overflow-hidden">
      {/* Decorative background lines */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 right-0 h-px bg-white" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-white" />
        <div className="absolute top-0 bottom-0 left-1/4 w-px bg-white" />
        <div className="absolute top-0 bottom-0 right-1/4 w-px bg-white" />
      </div>
      
      <div className="relative px-8 py-14 lg:px-16 lg:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium tracking-tight text-primary-foreground">
            CTA Headline
          </h2>
          <p className="mt-4 text-base text-primary-foreground/80">
            Description
          </p>
          {/* Buttons */}
        </div>
      </div>
    </div>
  </div>
</section>
```

**Key Features**:
- Primary color background with white text
- Decorative structural lines (opacity-10)
- Centered content with max-width constraint
- Prominent CTA buttons

---

## Animations

### Animation Classes

**Fade Up**:
```tsx
className="animate-fade-up"
```
- Animates from `opacity: 0, translateY(12px)` to visible
- Duration: 0.6s ease-out

**Stagger Delays**:
```tsx
className="animate-fade-up stagger-1"  // 0.1s delay
className="animate-fade-up stagger-2"  // 0.2s delay
className="animate-fade-up stagger-3"  // 0.3s delay
// ... up to stagger-5 (0.5s delay)
```

**Scale In**:
```tsx
className="animate-scale-in"
```
- Animates from `scale(0.98)` to `scale(1)`
- Duration: 0.4s ease-out

**Pulse**:
```tsx
className="animate-pulse"  // Tailwind default
className="animate-pulse-subtle"  // Custom subtle version
```

### Animation Guidelines

1. **Use sparingly** - Animations should enhance, not distract
2. **No hero section entrance animations** - Hero sections should render immediately without fade-in, slide-up, or other entrance effects
3. **Stagger animations** for lists/grids create elegant reveals (in non-hero sections)
4. **Fade-up** is the primary entrance animation for content sections below the fold
5. **Respect prefers-reduced-motion** (handled by Tailwind)

### Framer Motion Usage

For more complex animations, use Framer Motion:

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.1 }}
>
  {/* Content */}
</motion.div>
```

---

## Icon Usage

### Icon Sizes

- **Small**: `w-4 h-4` (16px) - Inline with text, buttons
- **Medium**: `w-5 h-5` (20px) - Feature icons, list items
- **Large**: `w-6 h-6` (24px) - Prominent features

### Icon Containers

**Standard Icon Container**:
```tsx
<div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
  <Icon className="w-5 h-5 text-primary" />
</div>
```

**Hover Effect**:
```tsx
<div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
  <Icon className="w-5 h-5 text-primary" />
</div>
```

### Icon Guidelines

1. **Consistent sizing** within context
2. **Use primary color** for brand icons
3. **Muted color** for decorative/secondary icons
4. **Square containers** with `rounded-sm` maintain brutalist aesthetic

---

## Responsive Design

### Breakpoints

- **Mobile**: Default (0px+)
- **Tablet**: `sm:` (640px+)
- **Desktop**: `md:` (768px+)
- **Large Desktop**: `lg:` (1024px+)

### Responsive Patterns

**Typography**:
```tsx
className="text-4xl sm:text-5xl lg:text-6xl"
```

**Spacing**:
```tsx
className="py-24 lg:py-32"
className="p-6 lg:p-8"
```

**Layout**:
```tsx
className="grid md:grid-cols-2 lg:grid-cols-3"
className="flex-col sm:flex-row"
```

**Visibility**:
```tsx
className="hidden md:flex"  // Hide on mobile, show on desktop
className="md:hidden"        // Show on mobile, hide on desktop
```

### Mobile-First Approach

1. **Design for mobile first**, then enhance for larger screens
2. **Stack vertically** on mobile, horizontal on desktop
3. **Reduce padding** on mobile, increase on desktop
4. **Simplify navigation** on mobile (hamburger menu)

---

## Special Patterns

### Stats/Comparison Bars

```tsx
<div className="py-5 flex items-center gap-6">
  <span className="text-sm font-medium w-40 shrink-0">Label</span>
  <div className="flex-1 relative h-4">
    <div className="absolute left-0 h-full" style={{ width: `${value}%` }}>
      {/* Striped pattern */}
    </div>
  </div>
  <span className="text-sm font-medium tabular-nums w-12 text-right">
    {value}%
  </span>
</div>
```

### Testimonial Cards

```tsx
<div className="p-6 lg:p-8 bg-card border-r border-border">
  <div className="flex items-center gap-2 mb-6 pb-4 border-b border-dashed border-border">
    {/* Company info */}
  </div>
  <blockquote className="text-foreground leading-relaxed text-sm">
    Quote
  </blockquote>
  <div className="mt-6 pt-6 border-t border-border">
    {/* Author info */}
  </div>
</div>
```

### Pricing Cards

```tsx
<div className={`p-6 lg:p-8 ${popular ? "bg-primary/5" : "bg-card"}`}>
  {popular && <span className="absolute top-0 left-0 right-0 h-1 bg-primary" />}
  {/* Content */}
</div>
```

---

## Accessibility

### Color Contrast

- All text meets WCAG AA standards
- Primary color chosen for sufficient contrast
- Muted text used appropriately (not for critical information)

### Focus States

- All interactive elements have visible focus states
- Use `focus-visible:ring-2 focus-visible:ring-ring`

### Semantic HTML

- Use proper heading hierarchy (h1 → h2 → h3)
- Use semantic elements (`<nav>`, `<header>`, `<footer>`, `<section>`)
- Include ARIA labels where needed

### Keyboard Navigation

- All interactive elements are keyboard accessible
- Navigation supports tab order
- Mobile menu closes on escape key

---

## Implementation Checklist

When creating new components, ensure:

- [ ] Uses correct color tokens (`text-primary`, `bg-card`, etc.)
- [ ] Typography follows scale (serif for headings, sans for body)
- [ ] Spacing uses consistent scale (4px increments)
- [ ] Borders use `border-border` and `rounded-sm`
- [ ] Responsive breakpoints applied appropriately
- [ ] Animations are subtle and enhance UX
- [ ] Icons use consistent sizing and containers
- [ ] Buttons use `Button` component from `components/ui/button`
- [ ] Grid layouts use border pattern correctly
- [ ] Section spacing follows standard (`py-24 lg:py-32`)
- [ ] Container uses `max-w-7xl` with responsive padding

---

## Quick Reference

### Common Class Combinations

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

This design system ensures consistency, maintainability, and a cohesive user experience across the entire Wilmo platform. Refer to this document when building new components or pages.
