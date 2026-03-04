# Wilmo Prompt Guide

Simple prompts for common tasks. Each prompt references a knowledge file that contains all the context needed.

---

## Integration

**Create a new integration**

```
Create a new [NAME] integration.

Category: [ecommerce/shipping/email/warehouse/returns/migrations]
What it does: [brief description]
Key features: [list 3-4 features]

Reference: documentation/integration.md
Design: documentation/designspec.md
```

**Example:**
```
Create a new WooCommerce integration.

Category: ecommerce
What it does: Connect WooCommerce stores to sync orders, customers, and products
Key features: Order tracking, customer data sync, product inventory, automated responses

Reference: documentation/integration.md
Design: documentation/designspec.md
```

---

## Academy Guide

**Create an academy guide**

```
Create a guide for [TOPIC].

Type: [feature guide/best practices/setup guide]
What it covers: [brief description]

Reference: documentation/academy.md
Design: documentation/designspec.md
```

**Example:**
```
Create a guide for setting up AI training.

Type: feature guide
What it covers: How to train the AI on your brand voice and policies

Reference: documentation/academy.md
Design: documentation/designspec.md
```

---

## Demo

**Create a demo visualization**

```
Create a demo showing [SCENARIO].

Type: [chat/email]
Customer asks: [what they say]
AI does: [what actions it takes]

Reference: documentation/demo.md
Design: documentation/designspec.md
```

**Example:**
```
Create a demo showing a return request.

Type: chat
Customer asks: "I want to return my order, it doesn't fit"
AI does: Checks return window, creates return label, sends instructions

Reference: documentation/demo.md
Design: documentation/designspec.md
```

---

## Slides

**Create a slide**

```
Create a slide about [TOPIC].

Category: [intro/problem/solution/traction/business/team/closing]
Shows: [what the slide should display]

Reference: documentation/slides.md
Design: documentation/designspec.md
```

**Example:**
```
Create a slide about our case study results.

Category: traction
Shows: Viamaja metrics - 78% automation, 1.2M DKK saved, 86% faster

Reference: documentation/slides.md
Design: documentation/designspec.md
```

---

## Marketing

**Create a marketing asset**

```
Create a [PLATFORM] [TYPE] about [MESSAGE].

Platform: [LinkedIn/Twitter/Instagram/Facebook]
Type: [post/banner/story]
Message: [what it should say]

Reference: documentation/marketing.md
Design: documentation/designspec.md
```

**Example:**
```
Create a LinkedIn post about AI automation.

Platform: LinkedIn
Type: post
Message: "Stop hiring. Start automating." with our automation stats

Reference: documentation/marketing.md
Design: documentation/designspec.md
```

---

## Page

**Create a new page**

```
Create a page for [PURPOSE].

Sections: [list of sections needed]

Reference: documentation/designspec.md
```

**Example:**
```
Create a page for enterprise customers.

Sections: Hero, features grid, security section, pricing comparison, CTA

Reference: documentation/designspec.md
```

---

## Quick Reference

| Task | Knowledge File |
|------|----------------|
| New integration | `documentation/integration.md` |
| Academy guide | `documentation/academy.md` |
| Demo visualization | `documentation/demo.md` |
| Slide | `documentation/slides.md` |
| Marketing asset | `documentation/marketing.md` |
| Any page/component | `documentation/designspec.md` |
