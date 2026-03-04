# Slides Knowledge File

This document provides guidance for building presentation slides for Wilmo. When creating slides, leverage existing website components, content, and design patterns to ensure consistency.

## Design Reference

For all design-related decisions, refer to the [Design Specification](./designspec.md). Key elements include:

- **Color System**: Use the primary teal color palette defined in OKLCH
- **Typography**: Playfair Display (serif) for headings, Inter (sans-serif) for body text
- **Spacing**: Follow the consistent spacing scale (4px increments)
- **Borders**: Use `rounded-sm` (0.25rem) for brutalist aesthetic

## Content Sources

When building slides, pull information and assets from the live website to ensure accuracy and consistency.

### Founder & Team Information

Founder bios, photos, and company story can be found at:

```
/about
```

Use this page for:
- Founder names and roles
- Company history and mission
- Team member profiles
- Company values and culture

### Platform Demos

Real-time interactive demos showcasing the platform capabilities are available at:

```
/showcase/components
```

Use this page for:
- Live, interactive platform demonstrations
- Demo flows and user interactions
- Feature highlights and capabilities
- UI component examples in action

## Slide Building Guidelines

### Using Website Components

1. **Reuse existing components** - Don't recreate UI elements from scratch. Reference components from `components/ui/` for consistent styling
2. **Match color tokens** - Use the same color variables (`primary`, `muted-foreground`, etc.) as the website
3. **Maintain typography hierarchy** - Serif for titles, sans-serif for body, following the type scale

### Visual Consistency

- Use the same border patterns (sharp corners with `rounded-sm`)
- Apply the brutalist grid aesthetic for layouts
- Include proper whitespace following website spacing patterns
- Use icons consistently (Lucide React icons at standard sizes)

### Content Accuracy

- Always pull the latest information from the website
- Cross-reference `/about` for any team or company claims
- Embed or reference real-time demos from `/showcase/components` for live demonstrations
- Keep messaging aligned with website copy and tone

## Quick Reference

| Content Type | Source Location |
|--------------|-----------------|
| Design tokens & patterns | `./designspec.md` |
| Founder information | `/about` |
| Platform demos | `/showcase/components` |
| UI Components | `components/ui/` |
| Brand assets | Website header/footer |

---

## Slides System Architecture

The slides showcase is a library system that allows creating and viewing custom slide presentations.

### Routes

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

### File Structure

```
lib/
└── slides-registry.ts              # Slide metadata and helper functions

components/showcase/
├── index.ts                        # Main exports
├── slide-card.tsx                  # Thumbnail card with selection
├── slide-navigation.tsx            # Side navigation dots
├── slide-preview-modal.tsx         # Full-screen preview modal
└── slides/
    ├── index.ts                    # Slide component exports
    ├── title-slide.tsx
    ├── problem-slide.tsx
    ├── solution-slide.tsx
    ├── product-slide.tsx
    ├── traction-slide.tsx
    ├── market-slide.tsx
    ├── business-model-slide.tsx
    ├── team-slide.tsx
    └── contact-slide.tsx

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
