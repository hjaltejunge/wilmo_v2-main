# Magento Integration Guide

Connect your Magento store to Wilmo to power automated customer support with order, customer, and product data.

---

## Overview

- Order tracking and customer data synchronization
- Automated responses based on order status
- Inventory and product information access
- Ticket automation using store data

## Prerequisites

- Admin access to your Magento store
- Magento 2.x installation
- Access to Wilmo's integration settings

## Step 1: Access Wilmo Integrations

- Go to Integrations in Wilmo
- Select the Magento card
- Click Connect to open the dialog — you will need to go to your Magento Admin Panel to get the required credentials

## Step 2: Create Integration in Magento Admin

### 2.1 Access Magento Admin Panel

- Log in to your Magento Admin Panel
- Navigate to System → Integrations
- Click "Add New Integration"

### 2.2 Configure Integration Info

- Enter a name for the integration (e.g., "Wilmo Integration")
- Input the password for your Magento Admin Account
- Click "API"

## Step 3: Configure API Permissions

### 3.1 Set Resource Access

- Click on the "API" tab in the integration form
- Set Resource Access to "All"

### 3.3 Save and Activate

- Click "Save" to create the integration
- Once it's saved navigate back to the integration in Magento and click "Activate"
- Click "Allow" to confirm the permissions

## Step 4: Get your Magento credentials

Once you have activated the integration, you will find the following credentials in the integration page:

- **Consumer Key**
- **Consumer Secret**
- **Access Token**
- **Access Token Secret**

## Step 5: Complete Integration in Wilmo

### 5.1 Enter Your Credentials

- Go back to Wilmo
- Submit your Magento credentials
- Click Connect
- Wilmo validates credentials and establishes connection

## Troubleshooting

### Common Issues

- "Invalid API credentials": verify Access Token is correct and integration is activated
- "Store not found": check your Store URL includes the full domain with https:// and no trailing slash
- "Insufficient permissions": ensure the integration has the required API permissions
- "Connection timeout": verify your Magento store is accessible

## Integration Features

### Customer Data

- Contact information
- Customer groups and segments
- Customer Order History

### Product Information

- Details, inventory, pricing, variants
- Product attributes and categories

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

### Magento Compliance

- Follows Magento API usage guidelines
- Respects customer privacy and data protection

## Updating Integration

### Modify Credentials

- Go to Integrations in Wilmo
- Edit credentials on the Magento card
- Save changes

### Remove Integration

- Go to Integrations in Wilmo
- Disconnect Magento and confirm

## Support

If issues persist, contact Wilmo support with your store domain and error details.

## Video guide
