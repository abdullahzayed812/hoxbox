/**
 * HOXBOX STREAMING COMPANION SYSTEM
 * Architecture & Integration Guide
 * 
 * This document describes how the character system functions as an
 * interactive entertainment companion for an anime streaming platform.
 */

# Streaming Companion System Overview

## Purpose

The Streaming Companion System transforms HOXBOX characters into interactive entertainment partners that enhance content discovery, viewing engagement, and user retention for an anime streaming platform (similar to DramaBox).

Unlike combat or gameplay systems, companions react to **streaming engagement events**:
- Content browsing and discovery
- Episode playback and completion
- Reward claims and achievements
- Subscription/premium activations
- Trending content discoveries
- Personalized recommendations

---

## Architecture

### Core Components

#### 1. **CinematicCharacter** (`shared/character-system/components/CinematicCharacter.tsx`)

The foundation component that renders a character with streaming-aware state management.

**Streaming States:**
```typescript
export type CharacterAction =
  | 'idle'                    // Default companion state
  | 'browsing'                // User exploring content
  | 'watching'                // Episode in playback
  | 'episode_completed'       // Episode finished
  | 'reward_claimed'          // Achievement/reward unlocked
  | 'subscription_activated'  // Premium tier activated
  | 'trending_discovered'     // Trending content found
  | 'welcome'                 // New user greeting
  | 'recommendation';         // Personal recommendation shown
```

**Emotion Mapping:**
Each streaming state automatically maps to appropriate character emotions:
- `browsing` → `curious` (shows interest in discovery)
- `watching` → `excited` (engaged with content)
- `episode_completed` → `victory` (celebrates user achievement)
- `reward_claimed` → `celebration` (shares joy of rewards)
- `subscription_activated` → `excited` (celebrates premium access)

**Audio Feedback:**
- Each state triggers world-specific sound cues via `useSound()`
- Durations vary: major events (subscription, episode completion) = 1200ms, default = 800ms

**Particle Effects:**
- State-specific particle intensity determines visual drama
- High-intensity events (rewards, completion) show enhanced particle bursts
- Particle counts range from 6 (idle) to 24 (reward_claimed)

---

#### 2. **StreamingCompanion** (`shared/character-system/components/StreamingCompanion.tsx`)

High-level wrapper component for ease of use in streaming UI.

**Hook: `useStreamingCompanion()`**
```typescript
const companion = useStreamingCompanion('boy');
companion.triggerEvent({
  type: 'episode_completed',
  contentMetadata: { episodeNumber: 5, seriesName: 'Attack on Titan' },
});
```

**Hook: `useStreamingCompanionAPI()`**
Provides semantic API for common streaming events:
```typescript
const api = useStreamingCompanionAPI(triggerEvent);
api.episodeCompleted(5, 'Attack on Titan');
api.claimReward('coins');
api.activateSubscription('Premium');
```

---

### Existing System Reuse

The companion system leverages 4+ existing shared modules, avoiding duplication:

| Module | Purpose | Integration |
|--------|---------|-------------|
| `shared/immersive/sound-system/SoundSystem.tsx` | World-specific audio cues | `ACTION_SOUND_MAP` plays events |
| `shared/particle-systems/index.tsx` | World-unique particle effects | `ParticleSystem` with streaming modes |
| `shared/world-system/particles/ParticleEngine.tsx` | Particle burst animations | `ParticleBurst` on events |
| `shared/motion/SpringPhysics.tsx` | Fluid motion primitives | `CharacterAnimations` leverage springs |
| `shared-design-system/motion/*` | Animation presets | Emotion→animation mapping |

---

## Streaming Event Flow

### Example: Episode Completion Event

```
User finishes episode
        ↓
App triggers: companion.episodeCompleted(episodeNumber, seriesName)
        ↓
CinematicCharacter receives action='episode_completed'
        ↓
Mapped emotion: 'victory'
Mapped sound: 'achievement'
Mapped particles: 20 burst count
        ↓
Component renders:
  - Character pose changes to victory (via CharacterAnimations)
  - Celebratory particles burst (ParticleBurst count=20)
  - Achievement sound plays (SoundSystem)
  - Animation runs for 1200ms
        ↓
onActionComplete callback fired
        ↓
Companion returns to idle state

Total UX: Instant, 1.2-second celebration with visual+audio feedback
```

---

## Companion Profiles

Each universe has a distinct streaming personality:

### KAISER (Boy Universe - Cyber Explorer)
- **Role:** Tech-savvy discovery guide
- **Specialty:** Trending content, high-energy rewards
- **Engagement Style:** Dynamic, enthusiastic
- **Content Affinity:** Action anime, sci-fi, gaming content
- **Special Effect:** Neon highlights, power surges

### SAKURA (Girl Universe - Dream Curator)
- **Role:** Magical story companion
- **Specialty:** Personalized recommendations, emotional support
- **Engagement Style:** Warm, supportive
- **Content Affinity:** Romance, fantasy, slice-of-life
- **Special Effect:** Sakura petals, magical sparkles

### NEON (Femboy Universe - Playful Entertainer)
- **Role:** Fun-loving engagement partner
- **Specialty:** Quirky finds, playful interaction
- **Engagement Style:** Witty, celebratory
- **Content Affinity:** Comedy, parody, interactive experiences
- **Special Effect:** Neon glitch, paw celebrations

---

## Integration Examples

### 1. Video Player Integration

```typescript
import { useStreamingCompanionAPI } from '@shared/character-system';

export const VideoPlayer = ({ seriesName, episodeNumber }) => {
  const { currentAction, triggerEvent, handleAnimationComplete } = 
    useStreamingCompanion('boy');
  
  const api = useStreamingCompanionAPI(triggerEvent);

  const handlePlayStart = () => {
    api.startWatching(episodeTitle, seriesName);
  };

  const handlePlayEnd = () => {
    api.episodeCompleted(episodeNumber, seriesName);
  };

  return (
    <div>
      <video onPlay={handlePlayStart} onEnded={handlePlayEnd} />
      <StreamingCompanion
        universe="boy"
        visible={true}
        size="md"
        autoHideAfterEvent={true}
      />
    </div>
  );
};
```

### 2. Discovery/Browse Integration

```typescript
export const DiscoveryPage = ({ universe }) => {
  const { triggerEvent } = useStreamingCompanion(universe);
  const api = useStreamingCompanionAPI(triggerEvent);

  const handleTrendingClick = (title, category) => {
    api.discoverTrending(title, category);
  };

  const handleRecommendationClick = (title) => {
    api.recommendContent(title);
  };

  return (
    <div>
      <TrendingGrid onTrendingClick={handleTrendingClick} />
      <RecommendationCarousel 
        onRecommendationClick={handleRecommendationClick}
      />
      <StreamingCompanion universe={universe} visible={true} />
    </div>
  );
};
```

### 3. Reward/Achievement Integration

```typescript
export const RewardSystem = ({ universe }) => {
  const { triggerEvent } = useStreamingCompanion(universe);
  const api = useStreamingCompanionAPI(triggerEvent);

  const handleRewardClaim = (rewardType) => {
    // API call to claim reward
    claimReward(rewardType);
    
    // Trigger companion celebration
    api.claimReward(rewardType);
  };

  const handleSubscribe = (tier) => {
    // API call to activate subscription
    activateSubscription(tier);
    
    // Trigger companion celebration
    api.activateSubscription(tier);
  };

  return (
    <div>
      <RewardButton onClick={() => handleRewardClaim('coins')} />
      <SubscribeButton onClick={() => handleSubscribe('Premium')} />
      <StreamingCompanion universe={universe} visible={true} />
    </div>
  );
};
```

---

## State Management Integration

### With Zustand (useWorldStore)

```typescript
// In streaming app state
interface StreamingAppState {
  currentUniverse: UniverseType;
  currentAction: CharacterAction;
  contentMetadata: StreamingEvent['contentMetadata'];
  
  triggerStreamingEvent: (event: StreamingEvent) => void;
}

export const useStreamingAppStore = create<StreamingAppState>((set) => ({
  currentUniverse: 'femboy',
  currentAction: 'idle',
  contentMetadata: undefined,
  
  triggerStreamingEvent: (event) => {
    set({
      currentAction: event.type,
      contentMetadata: event.contentMetadata,
    });
    
    // Auto-reset after event completes
    setTimeout(() => {
      set({ currentAction: 'idle' });
    }, event.duration || 800);
  },
}));
```

---

## Mobile & Responsive Design

The companion system is designed for multiple screens:

- **Mobile (sm):** Small companion on side, takes ~80-100px
- **Tablet (md):** Medium companion, ~100-150px
- **Desktop (lg/xl):** Large companion centerpiece, ~150-300px

All events remain visible and interactive at any size thanks to `maxWidth: 420px` container constraint.

---

## Performance Considerations

1. **Particle Systems:** Using canvas-based particles (already optimized)
2. **Audio:** Web Audio API with fallback synthesizer
3. **Animation Frames:** Reuses browser's RAF with cleanup
4. **Memory:** Companions are lightweight React components with memo optimization

---

## Accessibility

- ARIA labels on companion indicating current action
- Sound events can be muted via `useSound()` hook
- Animations respect `prefers-reduced-motion` if added to animations
- All events have text alternatives visible in UI

---

## Future Extensions

1. **Multi-Language Companion Dialogue:** Add spoken reactions (TTS)
2. **Social Features:** Companion reactions to friend activity
3. **Customization:** Let users choose companion universe per account
4. **Analytics:** Track engagement events triggered by companion interactions
5. **Seasonal Themes:** Limited-time companion cosmetics

---

## Design Principles

1. **Entertainment First:** Companion enhances joy, not interrupts it
2. **Reuse Existing:** Leverage already-built animation/particle systems
3. **Context-Aware:** Reactions reflect actual streaming actions, not gameplay
4. **World-Unified:** Same companion responds differently by universe aesthetic
5. **Non-Intrusive:** Events are visual+audio enhancements, not mandatory

The Streaming Companion transforms passive viewing into an **interactive, joyful experience** where users feel supported and celebrated in their content consumption journey.
