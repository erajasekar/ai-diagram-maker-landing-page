# SEO & Meta Tags Tools

## Meta Tags Comparison Tool

A Node.js script that compares meta tags between your production site and local development to ensure SEO tags are properly configured.

### Features

- ✅ Compares all critical SEO meta tags
- 🔍 Highlights missing or changed tags
- 🚨 Flags critical issues (missing robots, canonical tags)
- 🎨 Beautiful colored console output
- 📊 Summary statistics

### Quick Start

#### 1. Start Your Development Server

```bash
# Option 1: Development mode
npm run dev

# Option 2: Production preview mode (recommended for accurate comparison)
npm run build && npm run preview
```

#### 2. Run the Comparison

```bash
# Basic comparison
npm run compare-meta

# Verbose mode (shows all Open Graph and Twitter Card tags)
npm run compare-meta:verbose

# Or use the alias
npm run check:seo
```

### What It Checks

#### Critical Tags (SEO Blockers)
- 🔥 **`<meta name="robots">`** - Without this, Google can't index your site!
- 🔥 **`<link rel="canonical">`** - Critical for SEO
- 🔥 **`<title>`** - Required for search results

#### Important Tags
- **Description** - Shows in search results
- **Keywords** - Additional SEO signals
- **Open Graph** - Social media sharing (Facebook, LinkedIn)
- **Twitter Cards** - Twitter sharing previews

### Example Output

```
🔍 Fetching meta tags...

═══════════════════════════════════════════════════════════════
           META TAGS COMPARISON REPORT
═══════════════════════════════════════════════════════════════

Production URL: https://aidiagrammaker.com
Development URL: http://localhost:4321

⚠️  CRITICAL ISSUES (Production)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ✗ Missing robots meta tag - Google cannot index your site!
  ✗ Missing canonical URL - SEO issue!

✅ NEW TAGS IN DEVELOPMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  🔥 robots (CRITICAL!)
     index, follow
  ✓ canonical
     https://aidiagrammaker.com
  ✓ Open Graph tags (8 tags)
     og:type, og:url, og:title, og:description, ...
  ✓ Twitter Card tags (6 tags)
     twitter:card, twitter:title, twitter:description, ...

📊 SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  New tags:     4
  Changed tags: 0
  Identical:    2

✅ DEPLOYMENT RECOMMENDED
   The development version fixes critical SEO issues!

═══════════════════════════════════════════════════════════════
```

### Advanced Usage

#### Compare Different URLs

```bash
# Compare staging vs production
node scripts/compare-meta-tags.js \
  --prod https://aidiagrammaker.com \
  --dev https://staging.aidiagrammaker.com

# Compare two different ports
node scripts/compare-meta-tags.js \
  --prod http://localhost:4321 \
  --dev http://localhost:3000
```

#### Verbose Mode

See detailed listing of all Open Graph and Twitter Card tags:

```bash
npm run compare-meta:verbose
```

### Use Cases

#### Before Deployment
Compare your local build with production to ensure SEO improvements are working:

```bash
# Terminal 1: Build and preview locally
npm run build && npm run preview

# Terminal 2: Run comparison
npm run compare-meta
```

#### After Deployment
Verify the deployment worked correctly:

```bash
# Wait 2-3 minutes after deployment
npm run compare-meta
```

Should show: **"✓ NO CHANGES - Production and development versions are identical"**

#### Continuous Integration
Add to your CI/CD pipeline to catch SEO regressions:

```bash
# In your CI script
npm run build
npm run preview &
sleep 5  # Wait for preview server
npm run compare-meta
```

### Troubleshooting

#### "Error: ECONNREFUSED"

**Problem:** Development server is not running

**Solution:**
```bash
npm run dev
# or
npm run build && npm run preview
```

#### "Port already in use"

**Problem:** Port 4321 is occupied

**Solution:** Stop the conflicting process or use a different port:
```bash
node scripts/compare-meta-tags.js --dev http://localhost:YOUR_PORT
```

#### Script shows no changes but you made updates

**Problem:** Browser cache or build cache

**Solution:**
```bash
# Clear build cache
rm -rf dist/
npm run build
npm run preview

# Run comparison in new terminal
npm run compare-meta
```

### Integration with Chrome Extensions

This script complements (not replaces) browser extensions:

1. **Use this script** for automated checks and CI/CD
2. **Use META SEO Inspector extension** for visual validation
3. **Use both** for complete confidence before deployment

### Exit Codes

The script returns different exit codes for automation:

- `0` - Success, no critical issues
- `1` - Critical issues found or error occurred

This allows you to use it in CI/CD:

```bash
npm run compare-meta || echo "SEO issues detected!"
```

### What to Look For

#### ✅ Good Signs
- New robots tag with "index, follow"
- New canonical URL
- New Open Graph and Twitter Card tags
- Identical or improved descriptions

#### ⚠️ Warning Signs
- Changed robots tag (unless intentional)
- Missing canonical URL
- Reduced number of meta tags
- Empty or truncated descriptions

#### 🚨 Critical Issues
- Missing `<meta name="robots">`
- Missing `<link rel="canonical">`
- Missing `<title>`

---

## Support

For issues or questions about this tool:
1. Check the troubleshooting section above
2. Review the SEO_FIX_SUMMARY.md in the root directory
3. Verify your production site with Google Search Console

---

**Created:** November 19, 2025  
**Purpose:** Diagnose and prevent SEO meta tag issues  
**Related:** SEO_FIX_SUMMARY.md

