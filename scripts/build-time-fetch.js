#!/usr/bin/env node

/**
 * Pre-fetch all website data at build time for better performance
 * Usage: node scripts/build-time-fetch.js [website_id]
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const API_TOKEN = 'c4f7b8a9-3e29-4f52-a1d5-8d9e91a672c1';
const API_BASE = 'https://eclair.gg/api';

const DATA_TYPES = [
  'general', 'design', 'emails', 'addresses', 'phones', 'social_medias',
  'services', 'features', 'projects', 'reviews', 'team_members', 'partners',
  'faqs', 'news', 'events', 'gallery', 'calls_to_action', 'targets'
];

function getWebsiteId() {
  if (process.argv[2]) return process.argv[2];
  
  const currentDir = process.cwd();
  const folderName = path.basename(currentDir);
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  
  if (uuidRegex.test(folderName)) return folderName;
  
  console.error('❌ Could not determine website_id from folder name');
  process.exit(1);
}

function fetchData(websiteId, type) {
  return new Promise((resolve, reject) => {
    const url = `${API_BASE}/websites/${websiteId}/get_objects/${type}`;
    const options = {
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Accept': 'application/json'
      }
    };

    https.get(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          try {
            resolve(JSON.parse(data));
          } catch (e) {
            reject(new Error(`Failed to parse ${type}: ${e.message}`));
          }
        } else {
          reject(new Error(`HTTP ${res.statusCode} for ${type}`));
        }
      });
    }).on('error', reject);
  });
}

async function main() {
  const websiteId = getWebsiteId();
  console.log(`🔄 Pre-fetching data for website: ${websiteId}`);

  const results = {};
  const errors = [];

  // Fetch all data types in parallel
  await Promise.allSettled(
    DATA_TYPES.map(async (type) => {
      try {
        console.log(`  📡 Fetching ${type}...`);
        const data = await fetchData(websiteId, type);
        results[type] = data;
        console.log(`  ✅ ${type} fetched`);
      } catch (error) {
        console.log(`  ⚠️  ${type} failed: ${error.message}`);
        errors.push({ type, error: error.message });
      }
    })
  );

  // Ensure public directory exists
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Save pre-fetched data
  const outputPath = path.join(publicDir, 'website-data.json');
  const output = {
    websiteId,
    timestamp: new Date().toISOString(),
    data: results,
    errors
  };

  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2));

  console.log(`\n✅ Pre-fetch complete!`);
  console.log(`📄 Data saved to: ${outputPath}`);
  console.log(`📊 Successfully fetched: ${Object.keys(results).length}/${DATA_TYPES.length} endpoints`);
  
  if (errors.length > 0) {
    console.log(`⚠️  Errors: ${errors.length}`);
    errors.forEach(({ type, error }) => console.log(`   - ${type}: ${error}`));
  }
}

main().catch(console.error);