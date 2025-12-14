#!/bin/bash

# Interactive URL Navigator with Clipboard Copy
# Press ENTER to show next URL (automatically copied to clipboard)
# Ctrl+C to quit

URL_FILE="$(dirname "$0")/canonical-urls.txt"

# Check if file exists
if [ ! -f "$URL_FILE" ]; then
    echo "Error: $URL_FILE not found!"
    exit 1
fi

# Read URLs into array (compatible method)
urls=()
while IFS= read -r line; do
    urls+=("$line")
done < "$URL_FILE"

total=${#urls[@]}
current=0

# Function to copy to clipboard (works on macOS)
copy_to_clipboard() {
    echo -n "$1" | pbcopy
}

# Clear screen and show instructions
clear
echo "═══════════════════════════════════════════════════════════════"
echo "             URL Navigator & Clipboard Manager"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "Instructions:"
echo "  • Press ENTER to show next URL (auto-copied to clipboard)"
echo "  • Press Ctrl+C to quit"
echo ""
echo "Ready to start! Press ENTER to begin..."
echo "═══════════════════════════════════════════════════════════════"

# Wait for initial enter press
read -r

# Main loop
while [ $current -lt $total ]; do
    url="${urls[$current]}"
    current=$((current + 1))
    
    # Clear screen
    clear
    
    # Copy to clipboard
    copy_to_clipboard "$url"
    
    # Display URL
    echo "═══════════════════════════════════════════════════════════════"
    echo "  URL $current of $total"
    echo "═══════════════════════════════════════════════════════════════"
    echo ""
    echo "✓ Copied to clipboard:"
    echo ""
    echo "  $url"
    echo ""
    echo "═══════════════════════════════════════════════════════════════"
    
    if [ $current -lt $total ]; then
        echo ""
        echo "Press ENTER for next URL | Press Ctrl+C to quit"
        read -r
    else
        echo ""
        echo "✓ All URLs completed!"
        echo ""
        echo "Press ENTER to exit..."
        read -r
        exit 0
    fi
done
