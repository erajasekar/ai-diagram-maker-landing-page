# Canonical URL Verification Script

This script verifies that all canonical URLs defined in MDX files are accessible and return 2xx status codes on your local development server.

## What It Does

1. Scans all `.mdx` files in:
   - `src/data/post/`
   - `src/data/glossary/`

2. Extracts the canonical URL from each file's frontmatter (`metadata.canonical`)

3. Converts the canonical URL to a localhost URL (e.g., `https://aidiagrammaker.com/blog/...` → `http://localhost:4321/blog/...`)

4. Makes HTTP requests to verify each URL returns a 2xx status code

5. Provides a detailed report with:
   - ✓ Passed URLs (green)
   - ✗ Failed URLs (red)
   - ⚠ Files without canonical URLs (yellow)

## Prerequisites

- Node.js 18+ (required for native fetch API)
- Local development server running (Astro)

## How to Run

### Step 1: Ensure Your Dev Server is Running

In a separate terminal, make sure your Astro development server is running:

```bash
npm run dev
```

By default, Astro runs on `http://localhost:4321`.

### Step 2: Run the Verification Script

From the project root directory:

```bash
node scripts/verify-canonical-urls.js
```

### Step 3: Review the Output

The script will display:
- Progress for each file checked
- Real-time status (✓, ✗, or ⚠)
- A summary at the end
- Detailed information about any failures

## Custom Port

If your dev server is running on a different port, set the `PORT` environment variable:

```bash
PORT=3000 node scripts/verify-canonical-urls.js
```

## Example Output

```
╔════════════════════════════════════════════════════════════╗
║     Canonical URL Verification Script                     ║
╚════════════════════════════════════════════════════════════╝

Configuration:
  Localhost: http://localhost:4321
  Canonical Domain: https://aidiagrammaker.com

Checking directory: data/post
────────────────────────────────────────────────────────────
✓  7-best-ai-diagram-generators-2025.mdx
   /blog/7-best-ai-diagram-generators-2025 → 200

✓  ai-flowchart-maker.mdx
   /blog/ai-flowchart-maker → 200

...

════════════════════════════════════════════════════════════

Summary:
  Total files: 62
  Passed: 60
  Failed: 2
  No canonical: 0
```

## Exit Codes

- `0` - All URLs verified successfully
- `1` - One or more URLs failed verification

This makes the script suitable for CI/CD pipelines.

## Common Issues

### Issue: Connection Refused

**Error:** `ECONNREFUSED`

**Solution:** Make sure your development server is running:
```bash
npm run dev
```

### Issue: 404 Not Found

**Error:** `Status: 404`

**Possible causes:**
1. The canonical URL doesn't match the actual page route
2. The page hasn't been created yet
3. The route configuration in Astro is incorrect

**Solution:** Check that the canonical URL matches the actual file structure and routing.

### Issue: Port Mismatch

**Error:** Connection refused or timeout

**Solution:** Check what port your dev server is running on and set it:
```bash
PORT=3000 node scripts/verify-canonical-urls.js
```

## Integration with CI/CD

You can add this to your CI/CD pipeline to automatically verify canonical URLs:

```yaml
# .github/workflows/verify-urls.yml
name: Verify Canonical URLs

on: [push, pull_request]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run dev &
      - run: sleep 10 # Wait for server to start
      - run: node scripts/verify-canonical-urls.js
```

## Related Scripts

- `fix-canonical-urls-v2.js` - Script to fix incorrect canonical URLs
- `verify-urls.js` - Script to verify external links
- `verify-links.sh` - Shell script to verify all links in the site

