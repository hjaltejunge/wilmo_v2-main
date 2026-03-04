# Shipmondo Integration Guide

Connect your Shipmondo account to Wilmo to power automated customer support with order and shipping data.

---

## Overview

- Order and shipping data synchronization
- Automated responses based on shipping and order status
- Shipping and carrier information access
- Ticket automation using shipping data

## Prerequisites

- Access to your team's Shipmondo account
- Permission to create API tokens in Shipmondo
- Access to Shipmondo's integration settings
- Shipmondo account must be on the "Essentials" plan or higher

## Step 1: Access Wilmo Integrations

- Go to Settings → Integrations in Wilmo
- Select the Shipmondo card
- Click Connect to open the dialog

## Step 2: Create API token in Shipmondo

### 2.1 Access Shipmondo account

- Open Shipmondo
- Click Settings → Integrations → API
- Click on the "+" sign to create an API key

### 2.2 Create API token

- Type in a name for your Wilmo Integration (e.g. “Wilmo Integration”)
- Click Create
- Make sure the API access is set to "Active"
- Click Save

## Step 3: Complete Integration Setup

### 3.1 Enter Shipmondo Information

- Insert the "User" value from Shipmondo into the "Shipmondo Username" field in Wilmo
- Insert the "Key" value from Shipmondo into the "Shipmondo Api Key" field in Wilmo
- Make sure you have clicked "Save" in Shipmondo before connecting the integration in Wilmo

### 3.2 Connect Integration

- Review all information
- Click Connect
- Wilmo validates credentials and tests connection

## Integration Features

### Order Data

- Order event history and status
- Packaging and shipping provider information
- Carrier and shipping service details

### Shipping Data

- Droppoints and delivery options
- Shipping rates and delivery times

## Security & Privacy

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Scoped to your team
- Access logging for auditing

### Shipmondo Compliance

- Follows Shipmondo API usage guidelines
- Respects customer privacy and data protection

## Troubleshooting

### Common Issues

- “Invalid API credentials”: Verify API key and Username

## Updating Integration

### Modify API Key

- Settings → Integrations
- Edit "Shipmondo Username" and "Shipmondo Api Key" on the Shipmondo card
- Save changes

### Remove Integration

- Settings → Integrations
- Disconnect Shipmondo and confirm

## Support

If issues persist, contact Wilmo support with your store domain and error details.

## Video guide
