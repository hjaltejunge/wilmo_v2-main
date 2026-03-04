#!/usr/bin/env node
/**
 * Script to generate a static PNG OG image from the dynamic /api/og endpoint
 *
 * Usage:
 *   1. Start the dev server: npm run dev
 *   2. Run this script: node scripts/generate-og-image.js
 *
 * This will save the default OG image as public/og-image.png
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const OUTPUT_PATH = path.join(__dirname, '../public/og-image.png');

async function fetchImage(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;

    client.get(url, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        // Follow redirect
        fetchImage(response.headers.location).then(resolve).catch(reject);
        return;
      }

      if (response.statusCode !== 200) {
        reject(new Error(`Failed to fetch: ${response.statusCode}`));
        return;
      }

      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => resolve(Buffer.concat(chunks)));
      response.on('error', reject);
    }).on('error', reject);
  });
}

async function main() {
  console.log('Generating static OG image...');
  console.log(`Fetching from: ${BASE_URL}/api/og`);

  try {
    const imageBuffer = await fetchImage(`${BASE_URL}/api/og`);
    fs.writeFileSync(OUTPUT_PATH, imageBuffer);
    console.log(`✓ Saved to: ${OUTPUT_PATH}`);
    console.log(`  Size: ${(imageBuffer.length / 1024).toFixed(1)} KB`);
  } catch (error) {
    console.error('✗ Failed to generate OG image:', error.message);
    console.error('\nMake sure the dev server is running: npm run dev');
    process.exit(1);
  }
}

main();
