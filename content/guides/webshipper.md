# Webshipper Integration Guide

Connect your Webshipper account to Wilmo to power automated customer support with order and shipping data.

---

## Overview

- Order and shipment data synchronization
- Automated responses based on shipment status
- Shipment and carrier information access
- Ticket automation using shipment data

## Prerequisites

- Access to your team's Webshipper account
- Permission to create API tokens in Webshipper
- Access to Wilmo’s integration settings

## Step 1: Access Wilmo Integrations

- Go to Settings → Integrations in Wilmo
- Select the Webshipper card
- Click Connect to open the dialog

## Step 2: Create API token in Webshipper

### 2.1 Access Webshipper account

- Open Webshipper
- Click Settings → Access and tokens
- Click Create API token

### 2.2 Create API token

- Set Expires to "Never"
- Click "Select all" under scopes
- Click "Save" and copy the token
- Important: You will not be able to see the token again after saving, so be sure to copy it
- Click "Continue"

## Step 3: Complete Integration Setup

### 3.1 Enter Webshipper Information

- Webshipper Domain (e.g. `team-name.webshipper.io`)
- API Access Token

### 3.2 Connect Integration

- Review all information
- Click Connect
- Wilmo validates credentials and tests connection

## Integration Features

### Order Data

- Order event history and status
- Packaging and shipment provider information

### Shipping Data

- Droppoints and delivery options
- Shipping rates and delivery times
- Carrier and shipment service details

## Security & Privacy

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Scoped to your team
- Rate-limited API calls
- Access logging for auditing

### Webshipper Compliance

- Follows Webshipper API usage guidelines
- Respects customer privacy and data protection

## Troubleshooting

### Common Issues

- “Invalid API credentials”: verify tokens and scopes
- “Store not found”: check domain includes .webshipper.io
- “Insufficient permissions”: enable required scopes and reinstall

### API Rate Limits

- Webshipper API: 2 API calls per second with a bucket size of 40

## Updating Integration

### Modify API Tokens

- Settings → Integrations
- Edit tokens or domain on the Webshipper card
- Save changes

### Remove Integration

- Settings → Integrations
- Disconnect Webshipper and confirm

## Support

If issues persist, contact Wilmo support with your store domain and error details.

## Video guide
