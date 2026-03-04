# Zendesk Integration Guide

Connect your Zendesk account to Wilmo to synchronize all your tickets from Zendesk and have a seamless onboarding experience at Wilmo.

---

## Overview

- Ticket data synchronization

## Prerequisites

- Access to your team's Zendesk account
- Access to Zendesk's integration settings
- Access to Wilmo’s integration settings

## Step 1: Access Wilmo Integrations

- Go to Settings → Integrations in Wilmo
- Select the Zendesk card
- Click Connect to open the dialog

## Step 2: Find your API key in Zendesk

### 2.1 Access Zendesk account

- Open Zendesk
- Click the Gear icon to open the Zendesk Admin page
- Click the Apps & Integrations tab in the left sidebar
- Click "API tokens"
- Click Add API token"
- Give the API token a fitting description (e.g. "Wilmo Integration")
- Click Save
- Copy the API token
- Important: You will not be able to see the API token again after closing the window, so be sure to copy it

## Step 3: Complete Integration Setup

### 3.1 Enter Zendesk Information

- Insert the API key from Zendesk into the "Zendesk Api Token" field in Wilmo
- Insert the mail from your Zendesk account into the "Zendesk Email" field in Wilmo
- Copy the url of your current Zendesk page and paste it into the "Zendesk Subdomain" field in Wilmo

### 3.2 Connect Integration

- Review all information
- Click Connect
- Wilmo validates credentials and tests connection

## Integration Features

- Synchronizes all past tickets from Zendesk to Wilmo
- Synchronizes all users from Zendesk to Wilmo
- Synchronizes all contacts from Zendesk to Wilmo
- Synchronizes all tagsfrom Zendesk to Wilmo

## Security & Privacy

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Scoped to your team
- Access logging for auditing

### Zendesk Compliance

- Follows Zendesk API usage guidelines
- Respects customer privacy and data protection

## Troubleshooting

### Common Issues

- “The provided API key is invalid or expired”: verify API key, mail and subdomain
- “The provided mail is invalid”: verify mail
- “The provided subdomain is invalid”: verify subdomain

### Remove Integration

- Settings → Integrations
- Disconnect Zendesk and confirm

## Support

If issues persist, contact Wilmo support with your team's Zendesk account and error details.

## Video guide
