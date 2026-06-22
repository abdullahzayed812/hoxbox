#!/bin/bash
# HOXBOX - iOS Build Script

set -e

SCHEME=${1:-HOXBOX}
CONFIGURATION=${2:-Debug}

echo "🍎 Building iOS ($SCHEME - $CONFIGURATION)..."
echo "=============================================="

cd ios-app/ios

# Install pods
echo "📦 Installing CocoaPods..."
pod install

# Build
echo "🔨 Building..."
xcodebuild -workspace HOXBOX.xcworkspace \
    -scheme $SCHEME \
    -configuration $CONFIGURATION \
    -destination "generic/platform=iOS" \
    build

echo ""
echo "✅ Build complete!"
