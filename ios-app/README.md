# HOXBOX iOS Application

## Requirements
- macOS 14+ with Xcode 15+
- Node.js 20+
- CocoaPods 1.15+
- Apple Developer Account (for distribution)

## Setup
```bash
cd ios-app
pnpm install
cd ios && pod install
open HOXBOX.xcworkspace
```

## Build
- Development: Run from Xcode with simulator
- Release: Product → Archive → Distribute App

## Signing
1. Open HOXBOX.xcodeproj
2. Select "HOXBOX" target → Signing & Capabilities
3. Set Team and Bundle Identifier: `tv.hoxbox.app`
4. Enable "Automatically manage signing"

## Architecture
Same React Native codebase as android-app.
Shared source directory: `../android-app/src/`
