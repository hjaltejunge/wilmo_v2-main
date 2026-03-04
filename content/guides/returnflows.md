# Returnflows Integration Guide

Connect your Returnflows account to Wilmo to power automated customer support with returns, exchanges and claims data.

---

## Overview

- Return, exchange and claims data synchronization
- Automated responses based on live data from the return process

## Prerequisites

- Access to your team's Returnflows app in Shopify
- Access to Returnflows's integration settings

## Step 1: Access Wilmo Integrations

- Go to Settings → Integrations in Wilmo
- Select the Returnflows card
- Click Connect to open the dialog

## Step 2: Find your API key in Returnflows

### 2.1 Access Returnflows account

- Open Returnflows app in Shopify
- Click Settings → Integrations → Custom Integrations
- Click Add API key 
- Type in a name for your Wilmo Integration (e.g. “Wilmo Integration”)
- Click Create and copy the API key
- Important: You will not be able to see the API key again after closing the window, so be sure to copy it

## Step 3: Complete Integration Setup

### 3.1 Enter Returnflows Information

- Insert the API key from Returnflows into the "Returnflows Api Key" field in Wilmo

### 3.2 Connect Integration

- Review all information
- Click Connect
- Wilmo validates credentials and tests connection

## Integration Features

### Return Data

- Returns event history and status
- Returns, exchanges and claims information

## Security & Privacy

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Scoped to your team
- Access logging for auditing

### Returnflows Compliance

- Follows Returnflows API usage guidelines
- Respects customer privacy and data protection

## Troubleshooting

### Common Issues

- “The provided API key is invalid or expired”: verify API key

### API Rate Limits

- Returnflows API: 2 requests per second per IP address 
- Applied to all API endpoints
- Uses IP-based identification

### Authentication Rate Limiting

- 5 failed authentication attempts per 15 minutes 
- Uses IP address + User-Agent for identification
- Successful authentications are not counted

## Updating Integration

### Modify API key

- Settings → Integrations
- Edit "Returnflows Api Key" on the Returnflows card
- Save changes

### Remove Integration

- Settings → Integrations
- Disconnect Returnflows and confirm

## Support

If issues persist, contact Wilmo support with your store domain and error details.

## Video guide
