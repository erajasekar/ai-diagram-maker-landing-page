#!/bin/bash

# Link Verification Script for MDX Files
# Version: 1.0.0
# This script verifies canonical URLs and internal links in MDX files
# Usage: ./verify-links.sh [--verbose] [--fix]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

DATA_DIR="website-frontend/src/data"
ISSUES_FOUND=0
VERBOSE=false
FIX_MODE=false

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        --verbose|-v)
            VERBOSE=true
            shift
            ;;
        --fix|-f)
            FIX_MODE=true
            shift
            ;;
        --help|-h)
            echo "Usage: $0 [OPTIONS]"
            echo ""
            echo "Options:"
            echo "  --verbose, -v    Show detailed output including all valid links"
            echo "  --fix, -f        Attempt to auto-fix common issues (not implemented yet)"
            echo "  --help, -h       Show this help message"
            echo ""
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            echo "Use --help for usage information"
            exit 1
            ;;
    esac
done

echo "=================================================="
echo "  MDX Link Verification Script v1.0.0"
echo "=================================================="
echo "Checking: $DATA_DIR"
echo ""

# Count total MDX files
TOTAL_FILES=$(find "$DATA_DIR" -name "*.mdx" | wc -l | tr -d ' ')
echo "Found $TOTAL_FILES MDX files to verify"
echo ""

# Check 1: Canonical URL format
echo "${YELLOW}[1/7]${NC} Checking canonical URL format..."
CANONICAL_WRONG_FORMAT=$(grep -r "canonical URL:" "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')
CANONICAL_CORRECT=$(grep -r "canonical: https://" "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')

if [ "$CANONICAL_WRONG_FORMAT" -gt 0 ]; then
    echo "${RED}✗ Found $CANONICAL_WRONG_FORMAT files with incorrect format 'canonical URL:'${NC}"
    grep -rn "canonical URL:" "$DATA_DIR" --include="*.mdx" 2>/dev/null
    ISSUES_FOUND=$((ISSUES_FOUND + CANONICAL_WRONG_FORMAT))
else
    echo "${GREEN}✓ All canonical URLs use correct format${NC}"
    if [ "$VERBOSE" = true ]; then
        echo "  Found $CANONICAL_CORRECT files with canonical URLs"
    fi
fi
echo ""

# Check 2: Missing opening parentheses in links
echo "${YELLOW}[2/7]${NC} Checking for missing opening parentheses..."
MISSING_PAREN=$(grep -rE '\[.*\]/[^(]*\)' "$DATA_DIR" --include="*.mdx" 2>/dev/null | grep -v '](/' | wc -l | tr -d ' ')
if [ "$MISSING_PAREN" -gt 0 ]; then
    echo "${RED}✗ Found $MISSING_PAREN links with missing opening parentheses${NC}"
    echo "  Format should be: [text](/path) not [text]/path)"
    grep -rnE '\[.*\]/[^(]*\)' "$DATA_DIR" --include="*.mdx" 2>/dev/null | grep -v '](/' | head -10
    ISSUES_FOUND=$((ISSUES_FOUND + MISSING_PAREN))
else
    echo "${GREEN}✓ No missing opening parentheses found${NC}"
fi
echo ""

# Check 3: Bold/italic formatting around links
echo "${YELLOW}[3/7]${NC} Checking for incorrect markdown nesting..."
NESTED_MARKDOWN=$(grep -rE '\*+\[.*\]/.*\)\*+' "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')
if [ "$NESTED_MARKDOWN" -gt 0 ]; then
    echo "${RED}✗ Found $NESTED_MARKDOWN links with bold/italic around them${NC}"
    echo "  Format should be: [text](/path) not **[text](/path)**"
    grep -rnE '\*+\[.*\]/.*\)\*+' "$DATA_DIR" --include="*.mdx" 2>/dev/null | head -10
    ISSUES_FOUND=$((ISSUES_FOUND + NESTED_MARKDOWN))
else
    echo "${GREEN}✓ No incorrect markdown nesting found${NC}"
fi
echo ""

# Check 4: Valid internal link format
echo "${YELLOW}[4/7]${NC} Checking internal link format..."
TOTAL_INTERNAL_LINKS=$(grep -roh '\[.*\](/.*)' "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')
if [ "$TOTAL_INTERNAL_LINKS" -gt 0 ]; then
    echo "${GREEN}✓ Found $TOTAL_INTERNAL_LINKS properly formatted internal links${NC}"
else
    echo "${YELLOW}! No internal links found (this might be unexpected)${NC}"
fi
echo ""

# Check 5: Extra spaces in URLs
echo "${YELLOW}[5/7]${NC} Checking for extra spaces in URLs..."
EXTRA_SPACES=$(grep -rE '\(/.*  .*\)' "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')
if [ "$EXTRA_SPACES" -gt 0 ]; then
    echo "${RED}✗ Found $EXTRA_SPACES URLs with extra spaces${NC}"
    grep -rnE '\(/.*  .*\)' "$DATA_DIR" --include="*.mdx" 2>/dev/null
    ISSUES_FOUND=$((ISSUES_FOUND + EXTRA_SPACES))
else
    echo "${GREEN}✓ No URLs with extra spaces found${NC}"
fi
echo ""

# Check 6: Verify common path patterns
echo "${YELLOW}[6/7]${NC} Analyzing link destinations..."
BLOG_LINKS=$(grep -roh '\](/blog/[^)]*' "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')
GLOSSARY_LINKS=$(grep -roh '\](/glossary/[^)]*' "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')
FAQ_LINKS=$(grep -roh '\](/faq/[^)]*' "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')
OTHER_LINKS=$(grep -roh '\](/[^)]*' "$DATA_DIR" --include="*.mdx" 2>/dev/null | grep -v '/blog/' | grep -v '/glossary/' | grep -v '/faq/' | wc -l | tr -d ' ')

echo "${GREEN}✓ Link destination breakdown:${NC}"
echo "  - Blog links: $BLOG_LINKS"
echo "  - Glossary links: $GLOSSARY_LINKS"
echo "  - FAQ links: $FAQ_LINKS"
echo "  - Other internal links: $OTHER_LINKS"
echo ""

# Check 7: External links validation
echo "${YELLOW}[7/7]${NC} Checking external links..."
EXTERNAL_LINKS=$(grep -roh '\](https\?://[^)]*' "$DATA_DIR" --include="*.mdx" 2>/dev/null | wc -l | tr -d ' ')
echo "${GREEN}✓ Found $EXTERNAL_LINKS external links${NC}"
if [ "$VERBOSE" = true ]; then
    echo "  External domains used:"
    grep -roh '\](https\?://[^)]*' "$DATA_DIR" --include="*.mdx" 2>/dev/null | sed 's/](https\?:\/\///' | sed 's/\/.*//' | sort -u | sed 's/^/    - /'
fi
echo ""

# Summary
echo "=================================================="
echo "  Verification Summary"
echo "=================================================="
echo "Files checked: $TOTAL_FILES"
echo "Total internal links: $TOTAL_INTERNAL_LINKS"
echo "Total external links: $EXTERNAL_LINKS"
echo ""

if [ "$ISSUES_FOUND" -eq 0 ]; then
    echo "${GREEN}✓ All checks passed! No issues found.${NC}"
    echo ""
    echo "Your MDX files are properly formatted with:"
    echo "  ✓ Correct canonical URL format"
    echo "  ✓ Properly formatted markdown links"
    echo "  ✓ No malformed URLs"
    echo ""
    exit 0
else
    echo "${RED}✗ Found $ISSUES_FOUND total issues${NC}"
    echo ""
    echo "Please review the issues above and fix them."
    echo "Common fixes:"
    echo "  • Change 'canonical URL:' to 'canonical:'"
    echo "  • Change [text]/path) to [text](/path)"
    echo "  • Remove ** around links: **[text](/path)** to [text](/path)"
    echo ""
    exit 1
fi

