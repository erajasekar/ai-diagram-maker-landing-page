# Link Verification System

## Overview

This directory contains a comprehensive link verification system for MDX files in the `website-frontend/src/data` directory. The system ensures all canonical URLs and internal links are properly formatted and accurate.

## Files

### 1. `verify-links.sh`
The main verification script that checks all MDX files for common link issues.

### 2. `LINK_VERIFICATION_REPORT.md`
Historical report documenting all issues found during the initial verification (for reference only).

## Quick Start

### Running the Verification

```bash
# Basic verification
./verify-links.sh

# Verbose mode (shows detailed breakdown)
./verify-links.sh --verbose

# Show help
./verify-links.sh --help
```

### Exit Codes

- `0`: All checks passed ✓
- `1`: Issues found ✗

## What It Checks

The verification script performs 7 comprehensive checks:

### 1. **Canonical URL Format** ✓
Ensures all files use the correct format:
```yaml
metadata:
  canonical: https://aidiagrammaker.com/path/to/page
```

**NOT:**
```yaml
metadata:
    canonical URL: https://aidiagrammaker.com/path/to/page
```

### 2. **Missing Opening Parentheses** ✓
Ensures all markdown links have proper syntax:
```markdown
✓ Correct: [Link Text](/path/to/page)
✗ Wrong:   [Link Text]/path/to/page)
```

### 3. **Incorrect Markdown Nesting** ✓
Ensures links don't have unnecessary bold/italic formatting:
```markdown
✓ Correct: [Link Text](/path/to/page)
✗ Wrong:   **[Link Text](/path/to/page)**
✗ Wrong:   *[Link Text](/path/to/page)*
```

### 4. **Internal Link Format** ✓
Validates that internal links follow the proper format and counts them for reporting.

### 5. **Extra Spaces in URLs** ✓
Detects URLs with unintended extra spaces:
```markdown
✓ Correct: (/blog/my-article)
✗ Wrong:   (/blog/  my-article)
```

### 6. **Link Destination Analysis** ✓
Categorizes and counts links by destination:
- Blog links (`/blog/*`)
- Glossary links (`/glossary/*`)
- FAQ links (`/faq/*`)
- Other internal links

### 7. **External Links** ✓
Counts and validates external links (https:// URLs).

## Verification Results

### Current Status: ✅ ALL CHECKS PASSED

```
Files checked: 38 MDX files
Total internal links: 77
Total external links: 23

Link breakdown:
  - Blog links: 58
  - Glossary links: 17
  - FAQ links: 0
  - Other internal links: 3
```

## Common Issues Fixed

During the initial verification, we found and fixed:

1. **3 files** with incorrect canonical format (`canonical URL:` → `canonical:`)
2. **100+ instances** of missing opening parentheses in markdown links
3. **Multiple instances** of incorrect markdown nesting around links
4. **1 typo** in link path ("Repiositories" → "Repositories")
5. **1 malformed** link with extra character ("T[he" → "[The")

All issues have been resolved. ✅

## Best Practices

### Writing New MDX Files

When creating new MDX files, follow these guidelines:

1. **Canonical URLs:**
```yaml
metadata:
  canonical: https://aidiagrammaker.com/your/path/here
```

2. **Internal Links:**
```markdown
[Link Text](/blog/article-name)
[Another Link](/glossary/term-name)
```

3. **Avoid:**
```markdown
❌ **[Link](/path)**  (bold around link)
❌ [Link]/path)       (missing opening parenthesis)
❌ [Link](/ path)     (space in URL)
```

## Running in CI/CD

You can integrate this script into your CI/CD pipeline:

```yaml
# Example GitHub Actions
- name: Verify MDX Links
  run: ./verify-links.sh
```

The script will exit with code 1 if any issues are found, failing the CI build.

## Maintenance

### Regular Checks

Run the verification script:
- Before committing changes to MDX files
- As part of your PR review process
- Periodically (monthly) to catch any issues

### Updating the Script

The script is designed to be easily extensible. To add new checks:

1. Add a new check section following the existing pattern
2. Increment the check counter in the output
3. Update the total checks count in the progress indicator

## Troubleshooting

### Script Permissions
If you get a "permission denied" error:
```bash
chmod +x verify-links.sh
```

### No Issues Found But Links Still Broken

The script checks for **format issues** only. It does not verify that:
- Linked pages actually exist in your Astro setup
- External URLs are reachable
- Anchor links point to valid headings

For those checks, you'd need additional tooling.

## Support

For issues or suggestions, please contact the development team or create an issue in the project repository.

---

**Last Updated:** December 12, 2025  
**Version:** 1.0.0  
**Status:** ✅ All checks passing

