# Business Central Integration Guide

Connect your Microsoft Dynamics 365 Business Central environment to Wilmo to power automated customer support with order, customer, product, and inventory data from your ERP system.

---

## Overview

- Sales order, invoice, and shipment data synchronization
- Customer profiles and contact information
- Inventory and product details
- Uses Service-to-Service (S2S) authentication

## Prerequisites

- A Microsoft Dynamics 365 Business Central online environment (version 18.3 or later)
- An Azure AD account with one of: Global Administrator, Cloud Application Administrator, or Application Administrator role
- Admin access to Business Central with permission to manage Microsoft Entra applications
- Access to Wilmo's integration settings

## Step 1: Add the Wilmo Microsoft Entra Application

Wilmo is a multi-tenant Microsoft Entra application. Before it can access your Business Central data, an admin in your Azure AD tenant must grant consent. This creates a service principal (a local representation of Wilmo) in your tenant.

### 1.1 Find Microsoft Entra Applications

- Go to your Business Central Company on "https://businesscentral.dynamics.com/"
- Log in to Business Central
- Click on the "Search" button
- Search for "Microsoft Entra Applications" and click on it
- Click on "New"
- Copy the Client ID below and paste into the "Client ID" field on the page.

```
58faa29b-8827-44b8-a913-92f793e944af
```

- Write "Wilmo" in the Description field
- Set State to "Enabled"
- Scroll down to "User Permission Sets"
- Click on the empty box
- Click on the three dots "..." in the box
- Find "D365 BUS FULL ACCESS" and click on it
- IMPORTANT: Click on the "Company" box on the row with "D365 BUS FULL ACCESS" and select the Business Central Company you want to integrate with Wilmo
- Click "Grant Consent"
- Sign in with an Azure AD account with one of: Global Administrator, Cloud Application Administrator, or Application
- Click Accept

### 1.2 Find Tenant ID and Environment name

- Go to the Business Central home Dashboard
- Click on the "?" in the top right corner
- Click on "Help and Support"
- Scroll down to the "Report a problem" section
- Copy your Microsoft Entra tenant ID and store it some place temporarily
- Copy your Environment name and store it some place temporarily

## Step 2: Access Wilmo Integrations

- Go to Integrations in Wilmo
- Select the Business Central card
- Submit your Tenant ID
- Submit the Environment name (It's usually "Production")
- Click "Connect"

## Integration Features

### Customer Data

- Order history

### Product Information

- Details, inventory levels, pricing, and variants

### Order Management

- Sales orders, invoices, and shipment details

## Security & Privacy

### Authentication Model

- Service-to-Service (S2S) authentication using the OAuth 2.0 Client Credentials flow
- Wilmo authenticates as an application
- No user credentials are stored or required after setup

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Access is scoped to the permission sets assigned in Business Central
- Rate-limited API calls
- Access logging for auditing

### Compliance

- Follows Microsoft API usage guidelines
- Respects customer privacy and data protection

## Troubleshooting

### "Admin consent required"

- Ensure the account used to grant consent has Global Administrator, Cloud Application Administrator, or Application Administrator role

### "Application not found" in Business Central

- Verify admin consent was granted successfully in Azure AD
- Confirm the Client ID entered in Business Central matches Wilmo's Application (Client) ID exactly
- Confirm the Environment that is submitted is correct

### "Insufficient permissions" or missing data

- Ensure the application State is set to Enabled

### "Invalid tenant" or "Environment not found"

- Verify the Azure Tenant ID is correct
- Check the Business Central environment name matches exactly (case-sensitive)

### Remove Integration

- Settings → Integrations
- Disconnect Business Central and confirm
- Go to your Business Central Company on "https://businesscentral.dynamics.com/"
- Log in to Business Central
- Click on the "Search" button
- Search for "Microsoft Entra Applications" and click on it
- Find the "Wilmo" app
- Click on the three dots "..."
- Click "Delete"

## Support

If issues persist, contact Wilmo support with your Azure Tenant ID, Business Central environment name, and error details.

## Video guide

https://www.loom.com/share/2c3b69a68ab1492586c6917bdec2df54
