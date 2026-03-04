# Outlook Email Forwarding Setup Guide

Set up email forwarding from Outlook to your team inbox. Choose the method that matches your setup.

---

## Prerequisites

- An Outlook account (Outlook.com, Microsoft 365, or Exchange)
- Your team’s inbound email address (format: `inbound+{team-slug}@in.wilmo.ai`)

## Setup Options

Choose the method that matches your Outlook setup:

### Option 1: Outlook.com (Web Interface)

#### Step 1: Access Settings

- Go to Outlook.com and sign in
- Click the gear icon (⚙️) in the top-right corner
- Select “View all Outlook settings”

#### Step 2: Navigate to Mail Settings

- Click “Mail”
- Click “Sync email”
- Scroll to the “Forwarding” section

#### Step 3: Enable Forwarding

- Check “Enable forwarding”
- Enter your team inbound address:
```
inbound+your-team-slug@in.wilmo.ai
```

- Choose whether to keep a copy
- Click “Save”

### Option 2: Outlook Desktop App (Microsoft 365/Exchange)

#### Step 1: Open Outlook Settings

- Open the Outlook desktop application
- Click “File” in the top menu
- Select “Manage Rules & Alerts”

#### Step 2: Create Forwarding Rule

- Click “New Rule”
- Select “Apply rule on messages I receive”
- Click “Next” and keep defaults to apply to all messages

#### Step 3: Set Forwarding Action

- Check “forward it to people or public group”
- Click “people or public group” and enter your team inbound address
- Click “OK”, then “Next” twice
- Name your rule (e.g., “Forward to Team Inbox”) and click “Finish”

### Option 3: Outlook Web App (Office 365)

#### Step 1: Access Mail Settings

- Go to Office.com or your org’s Outlook Web App
- Open Outlook and click the gear icon (⚙️)
- Select “View all Outlook settings”

#### Step 2: Navigate to Mail Settings

- Click “Mail” > “Rules”
- Click “Add new rule”

#### Step 3: Create Forwarding Rule

- Name your rule (e.g., “Forward to Team”)
- Set condition to “Apply to all messages”
- Set action to “Forward to” and enter your team inbound address
- Choose whether to keep a copy and click “Save”

## Step 4: Test Your Setup

- Send a test email to your Outlook address
- Verify it appears in your team’s inbox within a few minutes
- Confirm a ticket is automatically created

## Troubleshooting

### Forwarding Not Working

- Check Junk/Spam for verification emails
- Disable conflicting rules
- Some Exchange servers restrict external forwarding
- Wait up to 30 minutes for rules to take effect

### Outlook-Specific Issues

- Exchange permissions may be required by your admin
- Ensure your forwarding rule is first in order
- Restart Outlook to clear cached rules
- Corporate policies may restrict external forwarding

### Common Errors

- “Unable to forward”: Check account permissions
- “Rule not applied”: Verify rule conditions and actions
- “Address not recognized”: Double-check the inbound format

## Important Notes

- Some Exchange servers limit forwarding frequency
- Forwarding happens via Microsoft’s secure servers
- Forwarding typically completes within 5–10 minutes
- Keep original Outlook emails as backup

## Alternative: Multiple Outlook Accounts

- Set up forwarding on each account individually
- Use the same team inbound address for all accounts
- All emails consolidate into your team inbox
- Use rules to categorize forwarded emails if needed
