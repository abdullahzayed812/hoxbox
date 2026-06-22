#!/bin/bash
# HOXBOX - Android Build Script

set -e

BUILD_TYPE=${1:-debug}

echo "📱 Building Android ($BUILD_TYPE)..."
echo "===================================="

cd android-app/android

# Clean
echo "🧹 Cleaning..."
./gradlew clean

# Build
echo "🔨 Building..."
if [ "$BUILD_TYPE" = "release" ]; then
    ./gradlew assembleRelease
    APK_PATH="app/build/outputs/apk/release/app-release.apk"
else
    ./gradlew assembleDebug
    APK_PATH="app/build/outputs/apk/debug/app-debug.apk"
fi

echo ""
echo "✅ Build complete!"
echo "📦 APK: $APK_PATH"
