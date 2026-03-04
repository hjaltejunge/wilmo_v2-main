# Traede Integration Guide

Connect your Traede account to Wilmo to synchronize orders, customers, inventory and product data for automated customer support.

---

## Overview

- Order tracking and customer data synchronization
- Product catalog and inventory information access
- Automated responses based on order data

## Prerequisites

- Access to your Traede account
- Access to Traede API Settings
- Access to Wilmo's integration settings

## Step 1: Access Wilmo Integrations

- Go to Integrations in Wilmo
- Find the Traede card
- Click Connect to open the dialog — you will need a Traede API Key and Traede App Key

## Step 2: Get Traede credentials

### 2.1 Create a Traede App key

- Go to [Traede's App registration](https://developer.traede.com/guides/register-api-app/)
- Input "Wilmo" into the "Application name" field
- Input your name, email, and company name into the "Contact information" corresponding fields
- Click "Register!" and you will be shown your App key
- Copy the App key and input it into the "Traede App Key" field in Wilmo

### 2.2 Get your Traede API Key

- Go to [Traede's API Usage documentation](https://developer.traede.com/guides/api-usage/authentication)
- Click the link that says "visiting this link"
- Once you are in the API keys dashbord click "Add new key"
- Input a name for your API key (e.g. "Wilmo Integration") and click "Add new key"
- Copy the API Key from Traede and input it into the "Traede API Key" field in Wilmo

## Step 3: Complete Integration Setup

### 3.1 Enter Traede Information

- Submit the Traede API Key and Traede App Key and click "Connect"
- Wilmo validates credentials and confirms "Traede integration connected successfully"

## Integration Features

### Customer Data

- Customer profiles and company information
- Order history and inventory information

### Product Information

- Product catalog and details
- Inventory levels

### Order Management

- Order status and tracking
- Shipping information
- Payment and invoice details

## Security & Privacy

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Scoped to your team
- Access logging for auditing

### Traede Compliance

- Follows Traede API usage guidelines
- Respects customer privacy and data protection

## Troubleshooting

### Common Issues

- "Invalid API credentials": Verify your API key and App key are correct

### Remove Integration

- Go to Integrations in Wilmo
- Disconnect Traede and confirm

## Support

If issues persist, contact Wilmo support with your Traede account details and error information.

## Video guide
