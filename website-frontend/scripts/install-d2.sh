#!/bin/bash

# Install D2 binary
echo "Installing D2 binary..."
curl -fsSL https://d2lang.com/install.sh | sh -s -- --prefix /tmp

# Add to PATH
export PATH=/tmp/bin:$PATH

# Verify installation
if command -v d2 &> /dev/null; then
    echo "D2 installed successfully"
    d2 --version
else
    echo "Failed to install D2"
    exit 1
fi

# Run the build
echo "Running build..."
npm run build
