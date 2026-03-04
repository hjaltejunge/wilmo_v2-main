# Shopify Integration Guide

Connect your Shopify store to Wilmo to power automated customer support with order, customer, and product data.

---

## Overview

- Order tracking and customer data synchronization
- Automated responses based on order status
- Inventory and product information access
- Ticket automation using store data

## Prerequisites

- Admin access to your Shopify store
- A Shopify partner account with a different email than the admin account
- Access to Wilmo's integration settings

## Step 1: Access Wilmo Integrations

- Go to Settings → Integrations in Wilmo
- Select the Shopify card
- Click Connect to open the dialog — you will need a Shop Domain, Client ID, and Client Secret

## Step 2: Create App in Shopify Developer Dashboard

### 2.1 Access Shopify Partner Dashboard

- Open Shopify Partner Dashboard in a different browser than your store admin
- Click "App distribution"
- Click "Visit Dev Dashboard"

### 2.2 Create App in Developer Dashboard

- Click "Create an app"
- Give the app a name (e.g., "Wilmo Integration")
- Click "Create"

## Step 3: Configure App

### 3.1 Set App URL

- Insert the Wilmo app URL into the "App URL" field
https://app.wilmo.ai

### 3.2 Make sure "Embed app in Shopify admin" is NOT checked

### 3.3 Choose the oldest available API version

### 3.4 Select Access Scopes

- Click "Select Scopes"
- Click "Admin API"
- Select all Admin API scopes
- Click "Done"

### 3.5 Set Redirect URL

- Insert this URL into the "Redirect URLs" field
https://app.wilmo.ai/api/v1/shopify/callback

### 3.6 Release the App Version

- Click "Release"
- Give the released version a name (e.g., "2")

## Step 4: Set Up Custom Distribution

### 4.1 Go back into the Shopify Partner Dashboard

- Refresh the page
- Click on the name of the app you just created
- Click "Choose distribution method"
- Select "Custom Distribution"

### 4.2 Get Your Shop Domain

- In your other browser, go to your Shopify store admin
- Click Settings → Domains
- Copy your Shopify domain (e.g., `mystore.myshopify.com`)

### 4.3 Configure Custom Distribution

- Go back to the Partner Dashboard
- Paste the store domain
- Click "Generate link"

### 4.4 Request Read All Orders Access

- Click "API access requests"
- Find the "Read all orders" scope
- Click "Request access"
- Enter a reason (e.g., "Wilmo AI help desk system")
- Click "Request access"
- Verify it says "Your app can access the full order history for all"

### 4.5 Create a New App Version

- Go back to the Developer Dashboard
- Click "Create a version"
- Click "Release" again
- Give it a new name (e.g., "3")

## Step 5: Complete Integration in Wilmo

### 5.1 Get Your Credentials

- In the Developer Dashboard, go to Settings
- Copy your Client ID
- Copy your Client Secret

### 5.2 Connect in Wilmo

- Go back to Wilmo
- Click on the Shopify integration
- Click Connect
- Enter your Shop Domain (e.g., `mystore.myshopify.com`)
- Paste the Client ID
- Paste the Client Secret
- Click Connect

## Step 6: Install the App

- After clicking Connect, you will be redirected to a Shopify installation page
- Click "Install"
- You will be redirected back to Wilmo's integrations page

## Troubleshooting

### "This installation link for this app is invalid"

This is a common error. To fix it:

- Go back to Shopify Partners → Distribution
- Copy the installation link shown there
- Go to your store admin browser and paste the link
- **Important:** Just open the page and then close it — do NOT click install yet
- Go back to Wilmo and try connecting again
- Enter your Shop Domain, Client ID, and Client Secret again
- Click Connect — it should now work

### Other Common Issues

- "Invalid API credentials": verify Client ID and Client Secret
- "Store not found": check domain includes .myshopify.com
- "Insufficient permissions": ensure you selected all Admin API scopes and requested read all orders access

## Integration Features

### Customer Data

- Profiles and order history
- Events and interactions
- Contact information

### Product Information

- Details, inventory, pricing, variants

### Order Management

- Status and tracking
- Shipping information
- Payment details

## Security & Privacy

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Scoped to your team
- Rate-limited API calls
- Access logging for auditing

### Shopify Compliance

- Follows Shopify API usage guidelines
- Respects customer privacy and data protection

## Updating Integration

### Modify Credentials

- Go to Settings → Integrations
- Edit credentials on the Shopify card
- Save changes

### Remove Integration

- Settings → Integrations
- Disconnect Shopify and confirm

## Support

If issues persist, contact Wilmo support with your store domain and error details.

## Video guide
