# 🎮 HOXBOX WORLD SYSTEM - ARCHITECTURE DOCUMENTATION

**Version:** 1.0.0  
**Last Updated:** June 5, 2026

---

## 📑 Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Folder Structure](#folder-structure)
4. [Data Models](#data-models)
5. [World Definitions](#world-definitions)
6. [APIs](#apis)
7. [Scalability Strategy](#scalability-strategy)
8. [Performance Strategy](#performance-strategy)
9. [Implementation Guide](#implementation-guide)

---

## 🎯 Overview

The HOXBOX World System transforms the application from a simple theme-switching mechanism into an immersive **World-Based Experience**. Each world (Boy/Girl/Femboy) is a complete digital ecosystem with its own visual language, assets, micro-interactions, and profile identity.

### Design Principles

1. **Immersive Worlds** - Not just colors, but complete visual experiences
2. **Asset Identity** - Each world has unique avatars, stickers, badges, and frames
3. **Micro-interactions** - World-specific hover, press, and feedback animations
4. **Profile Customization** - Users can express themselves within their world
5. **Performance First** - Lazy loading, caching, and optimization built-in

---

## 🏗️ Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    WORLD ENGINE                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │            WorldEngineProvider                        │   │
│  │  - Current World State                              │   │
│  │  - World Registry                                  │   │
│  │  - User State (avatars, badges, etc.)               │   │
│  │  - Unlock Management                                │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   BOY        │  │   GIRL       │  │   FEMBOY     │       │
│  │   WORLD      │  │   WORLD      │  │   WORLD      │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│ Avatar Engine │    │ Sticker Engine│    │  Profile     │
│               │    │               │    │  Decorations │
└───────────────┘    └───────────────┘    └───────────────┘
        │                     │                     │
        ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    THEME ASSET MANAGER                       │
│  - Asset Preloading                                        │
│  - Image Caching                                          │
│  - Fallback Assets                                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Folder Structure

```
shared/
├── world-system/
│   ├── engine/
│   │   ├── WorldEngineProvider.tsx    # Main provider
│   │   └── WorldEngineContext.ts     # Context definitions
│   │
│   ├── types/
│   │   └── world.types.ts            # All TypeScript types
│   │
│   ├── hooks/
│   │   ├── useWorld.ts               # World hook
│   │   └── useWorldAssets.ts         # Asset loading hook
│   │
│   ├── utils/
│   │   ├── worldRegistry.ts          # World registration
│   │   └── unlockManager.ts          # Unlock logic
│   │
│   ├── worlds/
│   │   ├── boy/
│   │   │   └── boy.world.ts          # Boy world definition
│   │   ├── girl/
│   │   │   └── girl.world.ts         # Girl world definition
│   │   └── femboy/
│   │       └── femboy.world.ts        # Femboy world definition
│   │
│   └── index.ts                     # Main export
│
├── avatar-engine/
│   ├── components/
│   │   ├── AvatarEngine.tsx          # Avatar management
│   │   ├── AvatarDisplay.tsx         # Avatar rendering
│   │   ├── AvatarSelector.tsx        # Avatar picker
│   │   └── AvatarWithFrame.tsx      # Avatar + frame combo
│   │
│   ├── types/
│   │   └── avatar.types.ts          # Avatar types
│   │
│   ├── data/
│   │   └── avatarPresets.ts         # Default avatars
│   │
│   ├── utils/
│   │   └── avatarUtils.ts           # Helper functions
│   │
│   └── index.ts                     # Main export
│
├── sticker-engine/
│   ├── components/
│   │   ├── StickerEngine.tsx        # Sticker management
│   │   ├── StickerPicker.tsx        # Sticker selection
│   │   ├── StickerDisplay.tsx       # Sticker rendering
│   │   ├── StickerPlacer.tsx        # Drag & drop placement
│   │   └── StickerReaction.tsx      # Quick reactions
│   │
│   ├── types/
│   │   └── sticker.types.ts         # Sticker types
│   │
│   ├── data/
│   │   └── stickerPacks.ts         # Default packs
│   │
│   └── index.ts
│
├── profile-decorations/
│   ├── components/
│   │   ├── ProfileFrame.tsx          # Frame component
│   │   ├── ProfileCard.tsx          # User profile card
│   │   ├── ProfileBanner.tsx        # Banner background
│   │   └── ProfileDecorationEditor.tsx # Customization UI
│   │
│   ├── types/
│   │   └── profile.types.ts         # Profile types
│   │
│   └── index.ts
│
└── theme-assets/
    ├── ThemeAssetManager.ts         # Asset loading & caching
    ├── assetRegistry.ts             # Asset URLs
    ├── preloadService.ts            # Preloading logic
    └── index.ts
```

---

## 📊 Data Models

### World

```typescript
interface World {
  id: 'boy' | 'girl' | 'femboy';
  name: string;
  displayName: string;
  tagline: string;
  description: string;
  
  visual: {
    colors: ColorPalette;
    typography: TypographyConfig;
    elements: VisualElements;
    background: BackgroundConfig;
  };
  
  assets: WorldAssets;
  components: WorldComponents;
  motion: WorldMotion;
  interactions: WorldInteractions;
  unlock: UnlockRequirement;
}
```

### WorldAssets

```typescript
interface WorldAssets {
  avatars: AvatarAsset[];
  badges: BadgeAsset[];
  frames: FrameAsset[];
  stickers: StickerAsset[];
  effects: EffectAsset[];
  reactions: ReactionAsset[];
}
```

### AvatarAsset

```typescript
interface AvatarAsset {
  id: string;
  worldId: WorldType;
  name: string;
  category: 'default' | 'gamer' | 'kawaii' | 'anime';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  imageUrl: string;
  thumbnailUrl: string;
  unlock: UnlockRequirement;
  tags: string[];
  variants?: AvatarVariant[];
}
```

### UnlockRequirement

```typescript
type UnlockRequirement = 
  | { type: 'free' }
  | { type: 'premium' }
  | { type: 'purchase'; price: number }
  | { type: 'achievement'; achievementId: string }
  | { type: 'level'; levelRequired: number };
```

---

## 🎨 World Definitions

### WORLD 1: BOY - Cyber Tech

| Property | Value |
|----------|-------|
| **Style** | Cyberpunk, Gaming, Futuristic |
| **Colors** | Blue (#2563EB), Cyan (#00D4FF) |
| **Feel** | Sharp, Fast, Competitive |
| **Motion** | Tech pulse, Scan lines, Glitch |
| **Avatars** | Gamer/Cyber themed |
| **Frames** | HUD-style, Neon borders |
| **Stickers** | GG EZ, Power Up, Victory |

### WORLD 2: GIRL - Kawaii Cute

| Property | Value |
|----------|-------|
| **Style** | Hello Kitty inspired, Cute, Pastel |
| **Colors** | Pink (#EC4899), Hot Pink (#FF69B4) |
| **Feel** | Soft, Bouncy, Dreamy |
| **Motion** | Heart float, Sparkle burst, Soft bounce |
| **Avatars** | Kawaii, Kitty, Princess themed |
| **Frames** | Heart borders, Kitty paradise |
| **Stickers** | Hearts, Sparkles, Cute Kitty |

### WORLD 3: FEMBOY - Anime Catboy

| Property | Value |
|----------|-------|
| **Style** | Soft Dark, Anime, Aesthetic |
| **Colors** | Purple (#8B5CF6), Lavender (#C084FC) |
| **Feel** | Smooth, Elegant, Emotional |
| **Motion** | Neko float, Purple aura, Breathing |
| **Avatars** | Neko, Prince, Celestial themed |
| **Frames** | Star neko, Aurora dream |
| **Stickers** | Neko face, Star burst, Heart eyes |

---

## 🔌 APIs

### WorldEngineProvider

```typescript
interface WorldEngineContextType {
  // Current World
  currentWorld: World;
  currentWorldType: WorldType;
  
  // World Registry
  worlds: Record<WorldType, World>;
  getWorld: (type: WorldType) => World;
  
  // World Switching
  switchWorld: (type: WorldType) => Promise<void>;
  isSwitching: boolean;
  
  // User State
  userState: UserWorldState;
  updateUserState: (updates: Partial<UserWorldState>) => void;
  
  // Asset Management
  getAvatars: (worldType?: WorldType) => AvatarAsset[];
  getBadges: (worldType?: WorldType) => BadgeAsset[];
  getFrames: (worldType?: WorldType) => FrameAsset[];
  getStickers: (worldType?: WorldType) => StickerAsset[];
  getEffects: (worldType?: WorldType) => EffectAsset[];
  
  // Unlock
  isUnlocked: (type: WorldType) => boolean;
  unlockWorld: (type: WorldType) => Promise<boolean>;
  
  // Selection
  selectAvatar: (avatar: AvatarAsset) => void;
  selectFrame: (frame: FrameAsset) => void;
}
```

### Usage Example

```tsx
import { WorldEngineProvider, useWorldEngine } from './world-system';

// Wrap app
<WorldEngineProvider initialWorld="femboy">
  <App />
</WorldEngineProvider>

// Use in components
function MyComponent() {
  const { currentWorld, switchWorld, getAvatars } = useWorldEngine();
  
  const avatars = getAvatars();
  
  return (
    <div style={{ color: currentWorld.visual.colors.primary }}>
      {currentWorld.displayName}
    </div>
  );
}
```

### AvatarEngine

```typescript
interface AvatarEngineAPI {
  selectedAvatar: AvatarAsset | null;
  availableAvatars: AvatarAsset[];
  selectAvatar: (avatar: AvatarAsset) => void;
}
```

### StickerEngine

```typescript
interface StickerEngineAPI {
  stickers: StickerAsset[];
  groupedStickers: Record<string, StickerAsset[]>;
  onStickerSelect: (sticker: StickerAsset) => void;
}
```

---

## 📈 Scalability Strategy

### 1. Lazy Loading

```typescript
// Load world assets on demand
const loadWorldAssets = async (worldId: WorldType) => {
  const manager = ThemeAssetManager.getInstance();
  await manager.preloadWorldAssets(worldId);
};
```

### 2. Asset Bundling

```typescript
// Group assets by world for optimal loading
const assetManifest = {
  boy: {
    avatars: ['avatar-1.png', 'avatar-2.png', ...],
    badges: ['badge-1.png', ...],
    frames: ['frame-1.png', ...],
    stickers: ['sticker-1.png', ...]
  },
  // ...
};
```

### 3. World Extensions

```typescript
// Easy to add new worlds
const EXTENDED_WORLDS: Record<string, World> = {
  ...WORLDS,
  premium: PREMIUM_WORLD,
  seasonal: SEASONAL_WORLD
};
```

### 4. Dynamic Asset Registry

```typescript
// Register assets at runtime
const registerWorldAssets = (
  worldId: WorldType, 
  assets: Partial<WorldAssets>
) => {
  WORLDS[worldId].assets = {
    ...WORLDS[worldId].assets,
    ...assets
  };
};
```

---

## ⚡ Performance Strategy

### 1. Image Preloading

```typescript
// Preload critical assets
await preloadAssets([
  { url: '/boy/avatars/default.png', type: 'avatars' },
  { url: '/boy/frames/default.png', type: 'frames' }
]);
```

### 2. LRU Cache

```typescript
const assetCache = new LRUCache<string, HTMLImageElement>({
  max: 100,
  ttl: 1000 * 60 * 5 // 5 minutes
});
```

### 3. Virtual Lists

```typescript
// For large sticker/avatar lists
<VirtualList
  items={allStickers}
  renderItem={(sticker) => <StickerDisplay sticker={sticker} />}
  itemHeight={80}
/>
```

### 4. CSS Containment

```typescript
.sticker-item {
  contain: layout style paint;
}
```

### 5. RequestIdleCallback

```typescript
// Load non-critical assets during idle time
requestIdleCallback(() => {
  loadRareAvatars();
});
```

### Performance Targets

| Metric | Target |
|--------|--------|
| First Paint | < 1.5s |
| World Switch | < 500ms |
| Avatar Load | < 200ms |
| Sticker Grid | < 300ms |
| Memory (idle) | < 50MB |
| Memory (active) | < 150MB |

---

## 🚀 Implementation Guide

### Step 1: Wrap Your App

```tsx
// main.tsx
import { WorldEngineProvider } from 'shared/world-system';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <WorldEngineProvider initialWorld="femboy">
    <App />
  </WorldEngineProvider>
);
```

### Step 2: Use World Context

```tsx
// components/Header.tsx
import { useWorldEngine } from 'shared/world-system';

export function Header() {
  const { currentWorld, switchWorld } = useWorldEngine();
  
  return (
    <header 
      style={{ 
        background: currentWorld.visual.colors.surface,
        color: currentWorld.visual.colors.text.primary
      }}
    >
      <h1>{currentWorld.displayName}</h1>
      <button onClick={() => switchWorld('boy')}>Boy</button>
      <button onClick={() => switchWorld('girl')}>Girl</button>
    </header>
  );
}
```

### Step 3: Use Avatar Engine

```tsx
// components/AvatarSelector.tsx
import { AvatarEngine } from 'shared/avatar-engine';

export function AvatarSelector() {
  const engine = AvatarEngine({
    worldId: 'femboy',
    onAvatarChange: (avatar) => console.log(avatar)
  });
  
  return (
    <div>
      {engine.availableAvatars.map(avatar => (
        <button onClick={() => engine.selectAvatar(avatar)}>
          <img src={avatar.imageUrl} alt={avatar.name} />
        </button>
      ))}
    </div>
  );
}
```

### Step 4: Use Sticker Engine

```tsx
// components/StickerPicker.tsx
import { StickerPicker } from 'shared/sticker-engine';

export function StickerPicker() {
  const [selected, setSelected] = useState<string[]>([]);
  
  return (
    <StickerPicker
      worldId="femboy"
      selectedStickers={selected}
      onToggle={(id) => {
        setSelected(prev => 
          prev.includes(id) 
            ? prev.filter(i => i !== id)
            : [...prev, id]
        );
      }}
    />
  );
}
```

---

## 📦 Asset Requirements

### Image Sizes

| Asset Type | Thumbnail | Full | Format |
|-----------|----------|------|--------|
| Avatars | 64x64 | 256x256 | PNG/WebP |
| Badges | 32x32 | 128x128 | PNG/WebP |
| Frames | - | 512x512 | PNG/WebP |
| Stickers | 64x64 | 256x256 | PNG/WebP |
| Effects | - | CSS/Lottie | JSON/CSS |

### Animation Files

| Type | Format | Max Size |
|------|--------|----------|
| Micro-interactions | Lottie JSON | 50KB |
| Background effects | CSS/Lottie | 100KB |
| Sticker animations | Lottie | 100KB |

---

## 🔮 Future Extensions

### Planned Features

1. **World Seasons** - Limited-time world variations
2. **World Fusion** - Mix elements from multiple worlds
3. **Custom Worlds** - User-created worlds (future)
4. **World Trading** - NFT-style avatar trading (future)

### API Endpoints (Backend)

```typescript
// GET /api/worlds - List available worlds
// GET /api/worlds/:id - Get world details
// GET /api/worlds/:id/assets - Get world assets
// POST /api/worlds/:id/unlock - Unlock world
// GET /api/users/:id/avatars - User's avatars
// POST /api/users/:id/avatars - Purchase avatar
```

---

## 📄 License

Part of HOXBOX Design System © 2026