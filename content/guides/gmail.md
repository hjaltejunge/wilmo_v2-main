# Gmail Email Forwarding Setup Guide

Forward emails from your Gmail account to your team's inbound address to automatically create tickets.

---

## Prerequisites

- A Gmail account
- Your team’s inbound email address (format: `inbound+{team-slug}@in.wilmo.ai`)

## Step-by-Step Setup

### Step 1: Access Gmail Settings

- Open Gmail in your web browser
- Click the gear icon (⚙️) in the top-right corner
- Select “See all settings”
- Open the “Forwarding and POP/IMAP” tab

### Step 2: Add Forwarding Address

- In the Forwarding section, click “Add a forwarding address”
- Enter your team’s inbound email address:
```
inbound+your-team-slug@in.wilmo.ai
```

- Click “Next”
- Click “Proceed” to confirm

### Step 3: Automatic Verification & Completion

- Gmail sends a verification email to your team address
- Our system automatically detects and processes the verification email
- You’ll see verification status in your team mailbox settings
- No manual action required

Verification is typically completed within seconds.### Optional: Enable Forwarding in Gmail

- Return to “Forwarding and POP/IMAP”
- Select “Forward a copy of incoming mail to”
- Choose your team address
- Select “keep Gmail’s copy in the Inbox” (recommended)
- Click “Save Changes”

## Test Your Setup (Optional)

- Send a test email to your Gmail address
- Confirm it appears in your team’s inbox
- It should be automatically converted to a ticket

## Troubleshooting

### Forwarding Not Working

- Check Spam Folder for the verification email
- Verify the inbound address format is correct
- Check filters and spam settings
- Wait for propagation (up to 24 hours in rare cases)

### Still Having Issues?

- Remove and re-add the forwarding address
- Gmail forwards to only one external address at a time
- Contact your team administrator to verify the inbound address

## Important Notes

- Forwarding typically happens within seconds
- Emails are sent securely through Gmail’s servers
- Keep original emails in Gmail as backup

## Alternative: Multiple Gmail Accounts

Support for forwarding from multiple Gmail accounts isn’t available by default. If you need this, contact support at villads@wilmo.ai.

## Video guide
