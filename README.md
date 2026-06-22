# HOXBOX — Premium Micro-Drama Streaming Platform

> Enterprise-grade, production-ready monorepo for all HOXBOX platform components.

## 🏗️ Architecture

```
sdsd/
├── android-app/          📱 React Native 0.74 — Android (tv.hoxbox.app)
├── ios-app/              📱 React Native 0.74 — iOS (tv.hoxbox.app)
├── dashboard/            🖥️  React 18 + Vite + Tailwind — Admin Dashboard
├── backend/              ⚙️  Express 5 + TypeScript + Drizzle ORM — API Server
├── api/                  🌐 API Gateway + Swagger UI + Rate Limiting
├── shared-design-system/ 🎨 TypeScript design tokens (colors, motion, typography)
├── shared-assets/        🖼️  Fonts, icons, character images, Lottie animations
├── shared-brand/         🏷️  Brand config, color system, motion guide
├── docs/                 📚 API guide, architecture diagrams
├── deployment/           🚀 Docker Compose, Nginx, Monitoring (Prometheus+Grafana)
├── ci-cd/                🔄 GitHub Actions (Android/iOS release + backend/dashboard CI)
└── production-config/    🔐 Env templates, security checklist
```

## ⚡ Quick Start

### Full Stack (Docker)
```bash
cd deployment
cp environment-template.env .env   # fill all secrets
docker-compose up -d
# API Docs: http://localhost:4000/docs
# Dashboard: http://localhost:3001
```

### Individual Services
```bash
# Backend
cd backend && cp .env.example .env && pnpm install && pnpm dev

# API Gateway
cd api && cp .env.example .env && pnpm install && pnpm dev

# Dashboard
cd dashboard && pnpm install && pnpm dev

# Android
cd android-app && pnpm install && pnpm android

# iOS (macOS only)
cd ios-app && pnpm install && cd ios && pod install && cd .. && pnpm ios
```

## 🎨 Design System

All platforms share one design language:
- **Visual Reference:** Zenless Zone Zero (ZZZ) — motion, animations, micro-interactions
- **Classic World Reference:** DramaBox — clarity, simplicity
- **4 Worlds:** Classic (#E50914) · Boy Anime (#00BFFF) · Girl Anime (#FFD700) · Femboy (#FF69B4)
- **Fonts:** Inter (UI) · Arial Black (Display)
- **Motion:** Spring-based, 150ms–800ms, physics-driven

## 🔐 Security
- JWT + Bcrypt authentication
- Rate limiting (global + per-endpoint)
- Helmet.js security headers
- Input validation (Zod schemas everywhere)
- Non-root Docker containers
- TLS 1.3 enforced in production

## 📊 Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile (Android + iOS) | React Native 0.74, React Navigation 6, MMKV |
| Dashboard | React 18, Vite 5, TailwindCSS 3, Recharts, Zustand |
| Backend | Express 5, TypeScript 5.4, Drizzle ORM, Winston |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| API Gateway | Express + http-proxy-middleware + Swagger UI |
| CI/CD | GitHub Actions |
| Monitoring | Prometheus + Grafana |
| Containerization | Docker + Docker Compose |

## 📜 License
Proprietary — © 2024 HOXBOX. All rights reserved.

---

## 🛠️ Recent Updates

### iOS App (v1.0)
- ✅ AppDelegate.swift & SceneDelegate.swift
- ✅ Complete Info.plist with all required permissions
- ✅ Assets.xcassets with AppIcon and AccentColor
- ✅ LaunchScreen.storyboard
- ✅ Updated Podfile with video player dependencies
- ✅ PrivacyInfo.xcprivacy for App Store compliance
- ✅ Unit test target (HOXBOXTests)

### Backend Modules Added
- ✅ **Payments** - Stripe integration (payment intents, subscriptions)
- ✅ **Notifications** - In-app notification system
- ✅ **Admin** - User & role management with audit logging
- ✅ **CDN** - CloudFront/S3 integration for media
- ✅ **Search** - Full-text search with autocomplete
- ✅ **Streaming** - HLS streaming endpoints
- ✅ **Email** - Transactional emails (verification, reset, purchase)

### Testing Infrastructure
- ✅ Backend API tests (Vitest + Supertest)
- ✅ Service unit tests
- ✅ Android component tests (Jest + Testing Library)
- ✅ CI/CD workflow updated with test stages

### Dashboard Enhancements
- ✅ RolesPage - Role management UI
- ✅ AuditLogsPage - Admin audit log viewer

---

## 🌀 Universe Engine (Immersive Worlds)

### Core Universe System
- ✅ **UniverseEngine.tsx** - Main universe orchestrator
- ✅ **4 Worlds**: Classic, Boy, Girl, Femboy
- ✅ **Splash Screens** - World-specific splash animations
- ✅ **Particle Systems** - Per-world unique effects

### Boy Universe (عالم الأولاد)
- ✅ `boy/character.tsx` - Boy character component
- ✅ `boy/config.ts` - Boy universe configuration
- ✅ `boy/button.tsx` - Boy-themed buttons
- ✅ `boy/particles.tsx` - Boy particle effects
- ✅ `boy/energy-sweep.tsx` - Energy sweep animation
- ✅ `boy/store-experience.tsx` - Boy store UI
- ✅ `boy/reward-celebration.tsx` - Boy rewards
- ✅ `boy/profile-space.tsx` - Boy profile space
- ✅ `boy/empty-state.tsx` - Boy empty states
- ✅ `boy/colors.ts` - Boy color palette

### Girl Universe (عالم البنات)
- ✅ `girl/character.tsx` - Girl character component
- ✅ `girl/config.tsx` - Girl universe configuration
- ✅ `girl/button.tsx` - Girl-themed buttons
- ✅ `girl/floating-hearts.tsx` - Floating hearts animation
- ✅ `girl/sakura-petals.tsx` - Sakura petal effects
- ✅ `girl/sakura-transition.tsx` - Sakura transitions
- ✅ `girl/store-experience.tsx` - Girl store UI
- ✅ `girl/reward-celebration.tsx` - Girl rewards
- ✅ `girl/profile-space.tsx` - Girl profile space
- ✅ `girl/empty-state.tsx` - Girl empty states

### Femboy Universe (عالم الفيمبوي)
- ✅ `femboy/character.tsx` - Femboy character component
- ✅ `femboy/config.tsx` - Femboy universe configuration
- ✅ `femboy/button.tsx` - Femboy-themed buttons
- ✅ `femboy/neon-particles.tsx` - Neon particle effects
- ✅ `femboy/neon-transition.tsx` - Neon transitions
- ✅ `femboy/cat-rain.tsx` - Cat rain animation
- ✅ `femboy/store-experience.tsx` - Femboy store UI
- ✅ `femboy/reward-celebration.tsx` - Femboy rewards
- ✅ `femboy/profile-space.tsx` - Femboy profile space
- ✅ `femboy/empty-state.tsx` - Femboy empty states

---

## 🎭 Character System

- ✅ `character-system/` - Full character system
- ✅ `character-universe/` - Character-Universe integration
- ✅ `world-system/` - World management system
- ✅ `motion/` - Premium motion animations

---

## 🎬 Motion & Animation System

- ✅ **PremiumAnimations.tsx** - Premium animation components
- ✅ **PremiumMotion.tsx** - Motion utilities
- ✅ **SpringPhysics.tsx** - Physics-based animations
- ✅ **SharedElementNavigation.tsx** - Element transitions
- ✅ **shared-design-system/motion/** - World-specific animations
  - ✅ WorldAnimationEngine.tsx
  - ✅ WorldMotionSystem.tsx
  - ✅ WorldSplashScreens.tsx
  - ✅ WorldLoginScreens.tsx
  - ✅ WorldHomeScreens.tsx
  - ✅ WorldCardEnhancements.tsx
  - ✅ WorldButtonEnhancements.tsx
  - ✅ 3DAnimeCards.tsx
  - ✅ LivingButtons.tsx
  - ✅ ParticleSystem.tsx
  - ✅ PageTransitions.tsx
  - ✅ CardMotion.tsx
  - ✅ ButtonMotion.tsx
  - ✅ ModalMotion.tsx
  - ✅ WorldVideoPlayer.tsx

---

## 📱 Native Platform Integration

### iOS (SwiftUI)
- ✅ `Universe/BoySplashView.swift`
- ✅ `Universe/GirlSplashView.swift`
- ✅ `Universe/FemboySplashView.swift`
- ✅ `Universe/UniverseTheme.swift`

### Android (Kotlin)
- ✅ `BoyUniverseTheme.kt`
- ✅ `GirlUniverseTheme.kt`
- ✅ `FemboyUniverseTheme.kt`
- ✅ `WorldType.kt`
- ✅ `character_universe.js` - Character engine JS bridge

---

## 🎁 Additional Systems

- ✅ **Gift System** - Gift store functionality
- ✅ **Shop System** - E-commerce components
- ✅ **Growth System** - Achievements & missions
- ✅ **Rating System** - Per-world rating components
- ✅ **Video Experience** - Immersive video player
- ✅ **Celebration System** - Reward celebrations
- ✅ **Avatar Engine** - Avatar management
- ✅ **Particle Systems** - Unified particle effects
