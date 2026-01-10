#!/usr/bin/env node

/**
 * Script to verify canonical URLs in MDX files
 * Checks if the canonical URLs return 2xx status codes when accessed on localhost
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const LOCALHOST_PORT = process.env.PORT || 4321; // Default Astro port
const LOCALHOST_URL = `http://localhost:${LOCALHOST_PORT}`;
const CANONICAL_DOMAIN = 'https://aidiagrammaker.com';

// Directories to check
const DIRECTORIES = [
  path.join(__dirname, '../src/data/post'),
  path.join(__dirname, '../src/data/glossary'),
];

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
};

/**
 * Extract canonical URL from MDX frontmatter
 */
function extractCanonicalUrl(content) {
  // Match the canonical URL in the frontmatter
  const canonicalMatch = content.match(/metadata:\s*\n\s*canonical:\s*(.+)/);
  if (canonicalMatch && canonicalMatch[1]) {
    return canonicalMatch[1].trim();
  }
  return null;
}

/**
 * Convert canonical URL to localhost URL
 */
function toLocalhostUrl(canonicalUrl) {
  if (!canonicalUrl) return null;
  return canonicalUrl.replace(CANONICAL_DOMAIN, LOCALHOST_URL);
}

/**
 * Extract path from URL
 */
function getPathFromUrl(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.pathname;
  } catch (error) {
    return url;
  }
}

/**
 * Check if URL returns 2xx status
 */
async function checkUrl(url) {
  try {
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
    });
    
    return {
      success: response.status >= 200 && response.status < 300,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error) {
    return {
      success: false,
      status: null,
      statusText: error.message,
    };
  }
}

/**
 * Get all MDX files from a directory
 */
function getMdxFiles(directory) {
  try {
    const files = fs.readdirSync(directory);
    return files
      .filter(file => file.endsWith('.mdx'))
      .map(file => path.join(directory, file));
  } catch (error) {
    console.error(`${colors.red}Error reading directory ${directory}: ${error.message}${colors.reset}`);
    return [];
  }
}

/**
 * Main verification function
 */
async function verifyCanonicalUrls() {
  console.log(`${colors.cyan}╔════════════════════════════════════════════════════════════╗${colors.reset}`);
  console.log(`${colors.cyan}║     Canonical URL Verification Script                     ║${colors.reset}`);
  console.log(`${colors.cyan}╚════════════════════════════════════════════════════════════╝${colors.reset}`);
  console.log();
  console.log(`${colors.blue}Configuration:${colors.reset}`);
  console.log(`  Localhost: ${LOCALHOST_URL}`);
  console.log(`  Canonical Domain: ${CANONICAL_DOMAIN}`);
  console.log();

  const results = {
    total: 0,
    passed: 0,
    failed: 0,
    noCanonical: 0,
    details: [],
  };

  for (const directory of DIRECTORIES) {
    const dirName = path.basename(path.dirname(directory)) + '/' + path.basename(directory);
    console.log(`${colors.yellow}Checking directory: ${dirName}${colors.reset}`);
    console.log(`${colors.gray}${'─'.repeat(60)}${colors.reset}`);

    const files = getMdxFiles(directory);

    for (const filePath of files) {
      const fileName = path.basename(filePath);
      results.total++;

      try {
        const content = fs.readFileSync(filePath, 'utf-8');
        const canonicalUrl = extractCanonicalUrl(content);

        if (!canonicalUrl) {
          results.noCanonical++;
          console.log(`${colors.yellow}⚠${colors.reset}  ${fileName}`);
          console.log(`   ${colors.gray}No canonical URL found${colors.reset}`);
          results.details.push({
            file: fileName,
            directory: dirName,
            status: 'no-canonical',
          });
          continue;
        }

        const localhostUrl = toLocalhostUrl(canonicalUrl);
        const urlPath = getPathFromUrl(canonicalUrl);

        const result = await checkUrl(localhostUrl);

        if (result.success) {
          results.passed++;
          console.log(`${colors.green}✓${colors.reset}  ${fileName}`);
          console.log(`   ${colors.gray}${urlPath} → ${result.status}${colors.reset}`);
          results.details.push({
            file: fileName,
            directory: dirName,
            canonical: canonicalUrl,
            status: result.status,
            result: 'passed',
          });
        } else {
          results.failed++;
          console.log(`${colors.red}✗${colors.reset}  ${fileName}`);
          console.log(`   ${colors.gray}${urlPath}${colors.reset}`);
          console.log(`   ${colors.red}Status: ${result.status || 'ERROR'} - ${result.statusText}${colors.reset}`);
          results.details.push({
            file: fileName,
            directory: dirName,
            canonical: canonicalUrl,
            localhost: localhostUrl,
            status: result.status,
            error: result.statusText,
            result: 'failed',
          });
        }
      } catch (error) {
        results.failed++;
        console.log(`${colors.red}✗${colors.reset}  ${fileName}`);
        console.log(`   ${colors.red}Error: ${error.message}${colors.reset}`);
        results.details.push({
          file: fileName,
          directory: dirName,
          error: error.message,
          result: 'error',
        });
      }

      console.log(); // Empty line between files
    }
  }

  // Summary
  console.log(`${colors.gray}${'═'.repeat(60)}${colors.reset}`);
  console.log();
  console.log(`${colors.cyan}Summary:${colors.reset}`);
  console.log(`  Total files: ${results.total}`);
  console.log(`  ${colors.green}Passed: ${results.passed}${colors.reset}`);
  console.log(`  ${colors.red}Failed: ${results.failed}${colors.reset}`);
  console.log(`  ${colors.yellow}No canonical: ${results.noCanonical}${colors.reset}`);
  console.log();

  // Show failed URLs if any
  if (results.failed > 0) {
    console.log(`${colors.red}Failed URLs:${colors.reset}`);
    console.log(`${colors.gray}${'─'.repeat(60)}${colors.reset}`);
    results.details
      .filter(d => d.result === 'failed' || d.result === 'error')
      .forEach(detail => {
        console.log(`  ${detail.file} (${detail.directory})`);
        if (detail.canonical) {
          console.log(`    Canonical: ${detail.canonical}`);
          console.log(`    Localhost: ${detail.localhost}`);
        }
        if (detail.error) {
          console.log(`    Error: ${detail.error}`);
        }
        console.log();
      });
  }

  // Exit with error code if there are failures
  if (results.failed > 0) {
    process.exit(1);
  }

  console.log(`${colors.green}All canonical URLs verified successfully! ✓${colors.reset}`);
}

// Run the verification
verifyCanonicalUrls().catch(error => {
  console.error(`${colors.red}Unexpected error: ${error.message}${colors.reset}`);
  console.error(error.stack);
  process.exit(1);
});

