# HOXBOX Platform Documentation

## Architecture Overview
```
                    ┌─────────────────────────────────────┐
                    │           Mobile Apps                │
                    │   Android (tv.hoxbox.app)            │
                    │   iOS     (tv.hoxbox.app)            │
                    └──────────────┬──────────────────────┘
                                   │ HTTPS
                    ┌──────────────▼──────────────────────┐
                    │         Nginx (SSL Termination)      │
                    └───────┬────────────────┬────────────┘
                            │                │
            ┌───────────────▼───┐   ┌────────▼──────────┐
            │  API Gateway :4000│   │  Dashboard :3001   │
            │  Rate Limiting    │   │  React Admin       │
            │  Versioning       │   │  Recharts          │
            │  Swagger Docs     │   └───────────────────┘
            └─────────┬─────────┘
                      │
            ┌─────────▼──────────────────────────────────┐
            │         Backend :5000                       │
            │  Express 5 + TypeScript                     │
            │  Modular: auth/users/series/episodes/coins  │
            │  JWT Auth + Rate Limiting + Validation      │
            └──────┬──────────────────────┬──────────────┘
                   │                      │
        ┌──────────▼──────┐   ┌──────────▼──────┐
        │  PostgreSQL 16  │   │   Redis 7        │
        │  Drizzle ORM    │   │   Cache/Sessions │
        └─────────────────┘   └─────────────────┘
```

## Monorepo Structure
```
sdsd/
├── android-app/          React Native 0.74 Android
├── ios-app/              React Native 0.74 iOS
├── dashboard/            React 18 + Vite + Tailwind Admin
├── backend/              Express 5 + TypeScript + Drizzle
├── api/                  API Gateway + Swagger Docs
├── shared-design-system/ TypeScript design tokens
├── shared-assets/        Fonts, icons, images
├── shared-brand/         Brand config JSON
├── docs/                 This documentation
├── deployment/           Docker, Nginx, Monitoring
├── ci-cd/                GitHub Actions workflows
└── production-config/    Env templates, checklists
```

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env   # fill in values
pnpm install
pnpm run migrate       # run DB migrations
pnpm dev               # http://localhost:5000
```

### 2. API Gateway
```bash
cd api
cp .env.example .env
pnpm install
pnpm dev               # http://localhost:4000
# Docs: http://localhost:4000/docs
```

### 3. Dashboard
```bash
cd dashboard
pnpm install
pnpm dev               # http://localhost:3001
```

### 4. Android
```bash
cd android-app
pnpm install
pnpm android           # requires Android emulator
```

### 5. iOS (macOS only)
```bash
cd ios-app
pnpm install
cd ios && pod install
pnpm ios               # requires Xcode + simulator
```

### Full Stack (Docker)
```bash
cd deployment
cp .env.example .env   # fill in all secrets
docker-compose up -d
```
