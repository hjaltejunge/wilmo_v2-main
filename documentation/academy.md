# Academy Guide Knowledge File

This document contains everything needed to create academy guides for Wilmo users. Reference this file when creating feature guides, best practices, or how-to content.

---

## Quick Summary

To create an academy guide:
1. Create markdown file at `/content/guides/[slug].md`
2. If it has a video, add to `guideVideos` in `/lib/integrations-data.ts`

---

## Guide Types

| Type | Purpose | Example |
|------|---------|---------|
| Feature guide | How to use a Wilmo feature | Inbox management, AI training |
| Best practices | Tips for optimal results | Response templates, automation rules |
| Setup guide | Initial configuration | Account setup, team settings |
| Workflow guide | End-to-end processes | Handling returns, escalation flows |

---

## Guide Template

Create at `/content/guides/[slug].md`:

```markdown
# [Guide Title]

[One paragraph overview of what this guide covers and who it's for.]

---

## Overview

- [Key point 1]
- [Key point 2]
- [Key point 3]
- [Key point 4]

## Prerequisites

- [What users need before starting]
- [Account requirements]
- [Access levels needed]

## Step 1: [Getting Started]

- Clear, actionable instruction
- Use specific UI paths: Settings → Feature → Option
- Include expected outcomes

## Step 2: [Main Configuration]

### 2.1 [Sub-step Title]
- Detailed instructions
- Tips for common scenarios

### 2.2 [Another Sub-step]
- More instructions

## Step 3: [Verification / Testing]

- How to confirm setup is correct
- Expected behavior
- What success looks like

## Troubleshooting

### "[Specific Error or Issue]"
- Cause and solution

### [Common Issue]
- How to resolve

## Best Practices

- Tip 1 for getting the most out of this feature
- Tip 2
- Tip 3

## Support

If you need additional help, contact Wilmo support with details about your setup and any error messages.

## Video guide
```

---

## Writing Guidelines

### Tone
- Clear and direct
- Action-oriented ("Click", "Select", "Enter")
- Friendly but professional

### Structure
- Start with overview/what they'll learn
- Break complex steps into numbered sub-steps
- Include troubleshooting for common issues
- End with support contact

### Formatting
- Use `→` for UI navigation paths (Settings → Integrations)
- Use bullet points for lists
- Use numbered steps for sequential actions
- Use ### for sub-sections within steps

### Content Tips
- Reference specific UI elements by name
- Include expected outcomes after each step
- Mention prerequisites upfront
- Add troubleshooting for known issues

---

## Adding Video Guides

For guides with videos, add to `guideVideos` in `/lib/integrations-data.ts`:

```typescript
export const guideVideos: Record<string, string> = {
  inbox: "https://www.loom.com/share/49de535b621545a3a3355d2fd204719f",
  "your-guide-slug": "https://www.loom.com/share/[video-id]",
}
```

The video will automatically appear on the guide page.

---

## Existing Guides Reference

Current non-integration guides:
- `inbox.md` - Inbox management guide
- `account-setup.md` - Initial account configuration
- `features.md` - Platform features overview

---

## File Locations Summary

| What | Where |
|------|-------|
| Guide content | `/content/guides/[slug].md` |
| Video URLs | `/lib/integrations-data.ts` → `guideVideos` |
| Guide loader | `/lib/get-guide-content.ts` |
