# PeakWMS Integration Guide

Connect your PeakWMS account to Wilmo to power automated customer support with warehouse, inventory, orders, and logistics data.

---

## Overview

- Warehouse and inventory data synchronization from PeakWMS
- Order tracking and fulfillment status access
- Product and stock information for customer inquiries
- Ticket automation using warehouse data

## Prerequisites

- Access to PeakWMS API settings
- Access to Wilmo's integration settings

## Step 1: Access Wilmo Integrations

- Go to Integrations in Wilmo
- Find the PeakWMS card
- Click Connect to open the dialog — you will need your PeakWMS API Key

## Step 2: Find Your API Credentials in PeakWMS

### 2.1 Access PeakWMS Integrations

- Open PeakWMS and log in to your account
- Go to Settings
- Click "Integrationer"
- Click "Open API Integrationer"

### 2.2 Create an Open API Integration in PeakWMS

- Click "OPSÆT NY INTEGRATION"
- Submit the name for your integration (e.g. "Wilmo Integration")
- Make sure "Tillad adgang til data fra andre integrationer" is ON
- Scroll down to the bottom and click "Gem"
- You will be shown your API Key
- Copy your API Key

## Step 3: Complete Integration Setup in Wilmo

### 3.1 Enter PeakWMS Information

- Copy the API Key from PeakWMS and paste it into the "PeakWMS API Key" field in Wilmo

### 3.2 Connect Integration

- Review all information
- Click Connect
- Wilmo validates credentials and confirms "PeakWMS integration connected successfully"

## Integration Features

### Warehouse Management

- Warehouse locations and zones
- Stock levels and availability
- Inventory movements and history

### Order Information

- Order status and fulfillment tracking
- Picking and packing status
- Shipping and delivery information

### Product Data

- Product details and SKUs
- Stock quantities across warehouses
- Product locations within warehouse

## Security & Privacy

### Data Encryption

- AES-256-CBC at rest; decrypted only when needed
- No sensitive data stored in plain text

### Access Control

- Scoped to your team
- Access logging for auditing

### PeakWMS Compliance

- Follows PeakWMS API usage guidelines
- Respects customer privacy and data protection

## Troubleshooting

### Common Issues

- "Invalid API credentials": Verify your API key is correct and has not expired

## Updating Integration

### Modify API Credentials

- Go to Integrations in Wilmo
- Edit credentials on the PeakWMS card
- Save changes

### Remove Integration

- Go to Integrations in Wilmo
- Disconnect PeakWMS and confirm

## Support

If issues persist, contact Wilmo support with your PeakWMS domain and error details.

## Video guide
