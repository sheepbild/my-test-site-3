#!/usr/bin/env node

/**
 * Fetch JSON configuration for website generation
 * Usage: node fetch-json.js [website_id]
 * 
 * If no website_id is provided, it will use the current folder name
 */

const https = require('https');
const path = require('path');
const fs = require('fs');

function getWebsiteId() {
  // If provided as argument
  if (process.argv[2]) {
    return process.argv[2];
  }
  
  // Use current folder name
  const currentDir = process.cwd();
  const folderName = path.basename(currentDir);
  
  // Validate UUID format
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (uuidRegex.test(folderName)) {
    return folderName;
  }
  
  console.error('❌ Could not determine website_id.');
  console.error('   Make sure you are in a website folder (UUID format)');
  console.error('   Or provide website_id as argument: node fetch-json.js <website_id>');
  process.exit(1);
}

function fetchJson(websiteId) {
  const url = `https://eclair.gg/api/websites/${websiteId}/json`;
  
  console.log(`🔄 Fetching JSON from: ${url}`);
  
  const options = {
    headers: {
      'Authorization': 'Bearer c4f7b8a9-3e29-4f52-a1d5-8d9e91a672c1',
      'Accept': 'application/json'
    }
  };
  
  https.get(url, options, (res) => {
    let data = '';
    
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      if (res.statusCode === 200) {
        try {
          const json = JSON.parse(data);
          
          // Save to file
          fs.writeFileSync('website-config.json', JSON.stringify(json, null, 2));
          
          console.log('✅ JSON fetched successfully!');
          console.log('📄 Saved to: website-config.json');
          console.log('');
          console.log('📋 Copy this JSON for website generation:');
          console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
          console.log(JSON.stringify(json, null, 2));
          console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
          
        } catch (error) {
          console.error('❌ Error parsing JSON response:', error.message);
          process.exit(1);
        }
      } else {
        console.error(`❌ HTTP Error: ${res.statusCode}`);
        console.error(`   Response: ${data}`);
        process.exit(1);
      }
    });
    
  }).on('error', (error) => {
    console.error('❌ Network error:', error.message);
    process.exit(1);
  });
}

const websiteId = getWebsiteId();
console.log(`🌐 Website ID: ${websiteId}`);
fetchJson(websiteId);