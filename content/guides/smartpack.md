# SmartPack Integration Guide

Connect your SmartPack account to Wilmo to power automated customer support with data regarding warehouse, orders, products, shipping and logistics.

---

## Overview

- Automated responses based on warehouse, order, customer, and product data synchronization
- Inventory and product information access
- Ticket automation using warehouse data

## Prerequisites

- Admin access to your SmartPack account
- Permission to add a "Private App" in SmartPack
- Access to Wilmo's integration settings

## Step 1: Access Wilmo Integrations

- Go to Settings → Integrations in Wilmo
- Select the SmartPack card
- Click Connect to open the dialog

## Step 2: Add Private App in SmartPack

### 2.1 Access SmartPack Admin

- Open [SmartPack Admin](https://b2c.smartpack.dk/Admin/Login?ReturnUrl=%2Fadmin%2F)
- Login with your SmartPack Username and Password
- Click "Customers" in the left sidebar
- Click the sales channel you want to add the Wilmo integration to

### 2.2 Create Custom App

- Click the settings button with the three dots in the top right corner of the page
- Click Apps / Integrations
- Click Add Private App
- Type in a name for your Wilmo Integration (e.g. “Wilmo Private App”)
- Click Save

## Step 3: Complete Integration Setup

### 3.1 Click "Edit" on the Private App you just created

- Copy and paste the "AccessToken" from Smartpack into the "Smartpack Access Token" fieldin Wilmo
- Copy and paste the "AppId" from Smartpack into the "Smartpack App Id" field in Wilmo
- Copy and paste the whole URL of the current SmartPack page from your browser into the "Smartpack Base Url" field in Wilmo

### 5.2 Connect Integration

- Review all information
- Click Connect
- Wilmo validates credentials and tests connection

## Integration Features

### Warehouse Management

- Warehouse information
- Warehouse inventory

### Product Information

- Details, inventory, pricing, variants, SKU's

### Order Management

- Shipping information
- Carrier information
- Payment details

## Security & Privacy

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Scoped to your team
- Access logging for auditing

### SmartPack Compliance

- Follows SmartPack API usage guidelines
- Respects customer privacy and data protection

## Troubleshooting

### Common Issues

- “Invalid API credentials”: verify tokens and scopes
- “Store not found”: Check that the SmartPack Base Url includes `".smartpack.dk"`

## Updating Integration

### Modify API Tokens

- Settings → Integrations
- Edit tokens or domain on the SmartPack card
- Save changes

### Remove Integration

- Settings → Integrations
- Disconnect SmartPack and confirm

## Support

If issues persist, contact Wilmo support with your store domain and error details.

## Video guide
