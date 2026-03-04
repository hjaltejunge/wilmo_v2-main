# Integration Knowledge File

This document contains everything needed to create a new integration for Wilmo. Reference this file when adding integrations.

---

## Quick Summary

To add an integration you need:
1. Add entry to `/lib/integrations-data.ts`
2. Create guide at `/content/guides/[slug].md`
3. Add logo to `/public/assets/integrations/`

---

## Data Structure

### Integration Entry

Add to the `integrations` array in `/lib/integrations-data.ts`:

```typescript
{
  slug: "integration-slug",           // URL-safe identifier (lowercase, hyphens)
  name: "Integration Name",           // Display name
  description: "Short description",   // One-liner for cards (~50 chars)
  longDescription: "Full description explaining what the integration does and its benefits for customer support.",
  category: "ecommerce",              // See categories below
  iconName: "ShoppingBag",            // See icons below
  logo: "/assets/integrations/integration-logo.webp",  // Logo path or null
  migration: false,                   // true only for helpdesk migrations
  features: [
    {
      title: "Feature Name",
      description: "What this feature does for the customer"
    },
    // Add 3-4 features
  ],
  guideContent: "integration-slug",   // Must match filename in /content/guides/ (without .md)
  videoUrl: "https://www.loom.com/share/...",  // Loom video URL or null
}
```

### Categories

| Category | Use For |
|----------|---------|
| `ecommerce` | Online stores (Shopify, Magento, WooCommerce, etc.) |
| `shipping` | Carriers and logistics (PostNord, GLS, Shipmondo, etc.) |
| `email` | Email providers (Gmail, Outlook) |
| `warehouse` | WMS systems (PeakWMS, etc.) |
| `returns` | Returns platforms (Returnflows, Reversio, Float) |
| `migrations` | Helpdesk migrations (Zendesk, Gorgias, Freshdesk) |

### Icons

| Icon | Use For |
|------|---------|
| `ShoppingBag` | E-commerce platforms |
| `Truck` | Shipping/logistics |
| `Package` | Parcel/delivery services |
| `Mail` | Email integrations |
| `MessageSquare` | Chat/messaging |
| `Warehouse` | WMS/inventory |
| `RotateCcw` | Returns management |
| `Headphones` | Helpdesk migrations |

---

## Guide Template

Create at `/content/guides/[slug].md`:

```markdown
# [Integration Name] Integration Guide

Connect your [Integration Name] account to Wilmo to power automated customer support with [relevant data types].

---

## Overview

- [Key capability 1]
- [Key capability 2]
- [Key capability 3]
- [Key capability 4]

## Prerequisites

- [What the user needs - e.g., admin access, API key, etc.]
- Access to Wilmo's integration settings

## Step 1: Access Wilmo Integrations

- Go to Settings → Integrations in Wilmo
- Select the [Integration Name] card
- Click Connect

## Step 2: [Get Credentials / Configure in Platform]

### 2.1 [Sub-step if needed]
- Detailed instructions
- Include specific UI paths

### 2.2 [Another sub-step]
- More instructions

## Step 3: Complete Connection

- Enter your credentials in Wilmo
- Click Connect
- Verify the connection is successful

## Troubleshooting

### "[Common Error Message]"
- Cause and solution

### Other Common Issues
- Issue: solution

## Integration Features

### [Data Category - e.g., Order Data]
- What data is synced and how it's used

### [Another Category]
- More details

## Security & Privacy

### Data Encryption
- AES-256-CBC at rest
- Decrypted only when needed
- No sensitive data stored in plain text

### Access Control
- Scoped to your team
- Rate-limited API calls

## Support

If issues persist, contact Wilmo support with your account details and error messages.

## Video guide
```

---

## Logo Requirements

Place at: `/public/assets/integrations/[integration]-logo.webp`

- **Format**: WebP preferred, PNG acceptable
- **Size**: 64x64 or 128x128 pixels
- **Naming**: `[slug]-logo.webp` or `[slug]-icon-logo.webp`

---

## Feature Writing Guidelines

Each integration should have 3-4 features. Follow this pattern:

**Good features:**
- "Order Tracking" - "Real-time order status and tracking information for customer inquiries"
- "Customer Data Sync" - "Access customer profiles, order history, and contact information"

**Feature categories by integration type:**

| Type | Common Features |
|------|-----------------|
| E-commerce | Order tracking, Customer data, Product info, Automated responses |
| Shipping | Shipment tracking, Carrier info, Delivery estimates, Event history |
| Returns | Return status, Exchange handling, Claims data, Live updates |
| Email | Auto ticket creation, Forwarding setup, Email backup |
| Warehouse | Inventory data, Order fulfillment, Stock levels |
| Migrations | Ticket sync, User import, Tag migration, AI training |

---

## Existing Integrations Reference

Current integrations by category:

**E-commerce**: Shopify, Magento, Traede
**Shipping**: Shipmondo, Webshipper, Homerunner, PostNord, Bring, DAO, GLS, Smartpack
**Email**: Gmail, Outlook
**Warehouse**: PeakWMS
**Returns**: Returnflows, Reversio, Float
**Migrations**: Zendesk, Gorgias, Herodesk, Dixa, Freshdesk

---

## File Locations Summary

| What | Where |
|------|-------|
| Integration data | `/lib/integrations-data.ts` |
| Guide content | `/content/guides/[slug].md` |
| Logo assets | `/public/assets/integrations/` |
| Types | `/lib/integrations-data.ts` (top of file) |
