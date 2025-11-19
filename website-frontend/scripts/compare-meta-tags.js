#!/usr/bin/env node

/**
 * Meta Tags Comparison Script
 * Compares meta tags between production and development/local versions
 * 
 * Usage:
 *   node scripts/compare-meta-tags.js
 *   node scripts/compare-meta-tags.js --prod https://aidiagrammaker.com --dev http://localhost:4321
 */

import https from 'https';
import http from 'http';

// Configuration
const CONFIG = {
  productionUrl: process.argv.includes('--prod') 
    ? process.argv[process.argv.indexOf('--prod') + 1] 
    : 'https://aidiagrammaker.com',
  developmentUrl: process.argv.includes('--dev')
    ? process.argv[process.argv.indexOf('--dev') + 1]
    : 'http://localhost:4321',
};

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
};

/**
 * Fetch HTML from a URL
 */
function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    
    client.get(url, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        resolve(data);
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

/**
 * Extract meta tags from HTML
 */
function extractMetaTags(html) {
  const tags = {
    title: '',
    canonical: '',
    robots: '',
    description: '',
    keywords: '',
    openGraph: [],
    twitter: [],
    other: [],
  };

  // Extract title
  const titleMatch = html.match(/<title[^>]*>(.*?)<\/title>/i);
  if (titleMatch) {
    tags.title = titleMatch[1].replace(/&amp;/g, '&').replace(/&#38;/g, '&');
  }

  // Extract canonical
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*>/i);
  if (canonicalMatch) {
    const hrefMatch = canonicalMatch[0].match(/href=["']([^"']+)["']/);
    tags.canonical = hrefMatch ? hrefMatch[1] : '';
  }

  // Extract meta tags
  const metaRegex = /<meta([^>]+)>/gi;
  let match;

  while ((match = metaRegex.exec(html)) !== null) {
    const metaTag = match[1];
    
    // Get name/property and content
    const nameMatch = metaTag.match(/(?:name|property)=["']([^"']+)["']/i);
    const contentMatch = metaTag.match(/content=["']([^"']+)["']/i);
    
    if (nameMatch && contentMatch) {
      const name = nameMatch[1];
      const content = contentMatch[1]
        .replace(/&amp;/g, '&')
        .replace(/&#38;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
      
      if (name === 'robots') {
        tags.robots = content;
      } else if (name === 'description') {
        tags.description = content;
      } else if (name === 'keywords') {
        tags.keywords = content;
      } else if (name.startsWith('og:')) {
        tags.openGraph.push({ name, content });
      } else if (name.startsWith('twitter:')) {
        tags.twitter.push({ name, content });
      } else if (!name.includes('viewport') && !name.includes('charset')) {
        tags.other.push({ name, content });
      }
    }
  }

  return tags;
}

/**
 * Compare two tag sets and return differences
 */
function compareTags(prodTags, devTags) {
  const differences = [];
  const improvements = [];
  const identical = [];

  // Compare title
  if (!prodTags.title && devTags.title) {
    improvements.push({
      type: 'NEW',
      tag: 'title',
      devValue: devTags.title,
    });
  } else if (prodTags.title !== devTags.title) {
    differences.push({
      type: 'CHANGED',
      tag: 'title',
      prodValue: prodTags.title,
      devValue: devTags.title,
    });
  } else if (prodTags.title) {
    identical.push({ tag: 'title', value: prodTags.title });
  }

  // Compare canonical
  if (!prodTags.canonical && devTags.canonical) {
    improvements.push({
      type: 'NEW',
      tag: 'canonical',
      devValue: devTags.canonical,
    });
  } else if (prodTags.canonical !== devTags.canonical) {
    differences.push({
      type: 'CHANGED',
      tag: 'canonical',
      prodValue: prodTags.canonical,
      devValue: devTags.canonical,
    });
  } else if (prodTags.canonical) {
    identical.push({ tag: 'canonical', value: prodTags.canonical });
  }

  // Compare robots - CRITICAL!
  if (!prodTags.robots && devTags.robots) {
    improvements.push({
      type: 'NEW',
      tag: 'robots (CRITICAL!)',
      devValue: devTags.robots,
      critical: true,
    });
  } else if (prodTags.robots !== devTags.robots) {
    differences.push({
      type: 'CHANGED',
      tag: 'robots',
      prodValue: prodTags.robots,
      devValue: devTags.robots,
      critical: true,
    });
  } else if (prodTags.robots) {
    identical.push({ tag: 'robots', value: prodTags.robots });
  }

  // Compare description
  if (!prodTags.description && devTags.description) {
    improvements.push({
      type: 'NEW',
      tag: 'description',
      devValue: devTags.description.substring(0, 80) + '...',
    });
  } else if (prodTags.description !== devTags.description) {
    differences.push({
      type: 'CHANGED',
      tag: 'description',
      prodValue: prodTags.description.substring(0, 60) + '...',
      devValue: devTags.description.substring(0, 60) + '...',
    });
  } else if (prodTags.description) {
    identical.push({ tag: 'description', value: prodTags.description.substring(0, 60) + '...' });
  }

  // Compare Open Graph tags
  const prodOgCount = prodTags.openGraph.length;
  const devOgCount = devTags.openGraph.length;
  
  if (prodOgCount === 0 && devOgCount > 0) {
    improvements.push({
      type: 'NEW',
      tag: `Open Graph tags (${devOgCount} tags)`,
      devValue: devTags.openGraph.map(t => t.name).join(', '),
    });
  } else if (prodOgCount !== devOgCount) {
    differences.push({
      type: 'CHANGED',
      tag: 'Open Graph tags',
      prodValue: `${prodOgCount} tags`,
      devValue: `${devOgCount} tags`,
    });
  } else if (prodOgCount > 0) {
    identical.push({ tag: 'Open Graph tags', value: `${prodOgCount} tags` });
  }

  // Compare Twitter Card tags
  const prodTwitterCount = prodTags.twitter.length;
  const devTwitterCount = devTags.twitter.length;
  
  if (prodTwitterCount === 0 && devTwitterCount > 0) {
    improvements.push({
      type: 'NEW',
      tag: `Twitter Card tags (${devTwitterCount} tags)`,
      devValue: devTags.twitter.map(t => t.name).join(', '),
    });
  } else if (prodTwitterCount !== devTwitterCount) {
    differences.push({
      type: 'CHANGED',
      tag: 'Twitter Card tags',
      prodValue: `${prodTwitterCount} tags`,
      devValue: `${devTwitterCount} tags`,
    });
  } else if (prodTwitterCount > 0) {
    identical.push({ tag: 'Twitter Card tags', value: `${prodTwitterCount} tags` });
  }

  return { differences, improvements, identical };
}

/**
 * Print colored output
 */
function printReport(prodTags, devTags, comparison) {
  console.log('\n' + colors.bright + colors.blue + '═══════════════════════════════════════════════════════════════' + colors.reset);
  console.log(colors.bright + colors.cyan + '           META TAGS COMPARISON REPORT' + colors.reset);
  console.log(colors.bright + colors.blue + '═══════════════════════════════════════════════════════════════' + colors.reset + '\n');

  console.log(colors.bright + 'Production URL:' + colors.reset, colors.gray + CONFIG.productionUrl + colors.reset);
  console.log(colors.bright + 'Development URL:' + colors.reset, colors.gray + CONFIG.developmentUrl + colors.reset);
  console.log('');

  // Critical Issues Section
  const hasCriticalIssues = !prodTags.robots || !prodTags.canonical;
  if (hasCriticalIssues) {
    console.log(colors.bright + colors.red + '⚠️  CRITICAL ISSUES (Production)' + colors.reset);
    console.log(colors.red + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset);
    
    if (!prodTags.robots) {
      console.log(colors.red + '  ✗ Missing robots meta tag - Google cannot index your site!' + colors.reset);
    }
    if (!prodTags.canonical) {
      console.log(colors.red + '  ✗ Missing canonical URL - SEO issue!' + colors.reset);
    }
    if (!prodTags.title) {
      console.log(colors.red + '  ✗ Missing title tag!' + colors.reset);
    }
    console.log('');
  }

  // New/Improved Tags
  if (comparison.improvements.length > 0) {
    console.log(colors.bright + colors.green + '✅ NEW TAGS IN DEVELOPMENT' + colors.reset);
    console.log(colors.green + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset);
    
    comparison.improvements.forEach(item => {
      const icon = item.critical ? '🔥' : '✓';
      console.log(colors.green + `  ${icon} ${item.tag}` + colors.reset);
      console.log(colors.gray + `     ${item.devValue}` + colors.reset);
    });
    console.log('');
  }

  // Changed Tags
  if (comparison.differences.length > 0) {
    console.log(colors.bright + colors.yellow + '📝 CHANGED TAGS' + colors.reset);
    console.log(colors.yellow + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset);
    
    comparison.differences.forEach(item => {
      console.log(colors.yellow + `  ≠ ${item.tag}` + colors.reset);
      console.log(colors.gray + '     Prod: ' + colors.reset + item.prodValue);
      console.log(colors.gray + '     Dev:  ' + colors.reset + item.devValue);
    });
    console.log('');
  }

  // Identical Tags
  if (comparison.identical.length > 0) {
    console.log(colors.bright + colors.gray + '✓ IDENTICAL TAGS' + colors.reset);
    console.log(colors.gray + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset);
    
    comparison.identical.forEach(item => {
      console.log(colors.gray + `  ✓ ${item.tag}` + colors.reset);
    });
    console.log('');
  }

  // Summary
  console.log(colors.bright + colors.blue + '📊 SUMMARY' + colors.reset);
  console.log(colors.blue + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset);
  console.log(`  ${colors.green}New tags:${colors.reset}     ${comparison.improvements.length}`);
  console.log(`  ${colors.yellow}Changed tags:${colors.reset}  ${comparison.differences.length}`);
  console.log(`  ${colors.gray}Identical:${colors.reset}     ${comparison.identical.length}`);
  
  // Overall status
  console.log('');
  if (hasCriticalIssues && comparison.improvements.length > 0) {
    console.log(colors.bright + colors.green + '✅ DEPLOYMENT RECOMMENDED' + colors.reset);
    console.log(colors.green + '   The development version fixes critical SEO issues!' + colors.reset);
  } else if (comparison.improvements.length > 0 || comparison.differences.length > 0) {
    console.log(colors.bright + colors.yellow + '⚡ CHANGES DETECTED' + colors.reset);
    console.log(colors.yellow + '   Review the changes before deploying.' + colors.reset);
  } else {
    console.log(colors.bright + colors.gray + '✓ NO CHANGES' + colors.reset);
    console.log(colors.gray + '   Production and development versions are identical.' + colors.reset);
  }
  
  console.log('\n' + colors.bright + colors.blue + '═══════════════════════════════════════════════════════════════' + colors.reset + '\n');
}

/**
 * Main execution
 */
async function main() {
  try {
    console.log(colors.cyan + '\n🔍 Fetching meta tags...\n' + colors.reset);

    // Fetch HTML from both URLs
    console.log(colors.gray + 'Fetching production...' + colors.reset);
    const prodHtml = await fetchHtml(CONFIG.productionUrl);
    
    console.log(colors.gray + 'Fetching development...' + colors.reset);
    const devHtml = await fetchHtml(CONFIG.developmentUrl);

    // Extract meta tags
    console.log(colors.gray + 'Extracting meta tags...' + colors.reset);
    const prodTags = extractMetaTags(prodHtml);
    const devTags = extractMetaTags(devHtml);

    // Compare and generate report
    const comparison = compareTags(prodTags, devTags);
    printReport(prodTags, devTags, comparison);

    // Detailed output option
    if (process.argv.includes('--verbose') || process.argv.includes('-v')) {
      console.log('\n' + colors.bright + '📋 DETAILED TAG LISTING' + colors.reset);
      console.log(colors.blue + '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━' + colors.reset);
      
      console.log('\n' + colors.bright + 'Open Graph Tags (Dev):' + colors.reset);
      devTags.openGraph.forEach(tag => {
        console.log(colors.gray + `  ${tag.name}: ` + colors.reset + tag.content.substring(0, 80));
      });

      console.log('\n' + colors.bright + 'Twitter Card Tags (Dev):' + colors.reset);
      devTags.twitter.forEach(tag => {
        console.log(colors.gray + `  ${tag.name}: ` + colors.reset + tag.content.substring(0, 80));
      });
      console.log('');
    }

    // Exit with appropriate code
    const hasCriticalIssues = !prodTags.robots || !prodTags.canonical;
    process.exit(hasCriticalIssues ? 1 : 0);

  } catch (error) {
    console.error(colors.red + '\n❌ Error:' + colors.reset, error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log(colors.yellow + '\n💡 Make sure your development server is running:' + colors.reset);
      console.log(colors.gray + '   npm run dev' + colors.reset);
      console.log(colors.gray + '   or' + colors.reset);
      console.log(colors.gray + '   npm run build && npm run preview' + colors.reset);
    }
    
    process.exit(1);
  }
}

// Run the script
main();

