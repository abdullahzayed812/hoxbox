# 🎬 HOXBOX Motion Design System Documentation

**Version:** 1.0.0  
**Last Updated:** June 5, 2026

---

## 📑 Table of Contents

1. [Overview](#overview)
2. [Theme Motion Personalities](#theme-motion-personalities)
3. [Motion Tokens](#motion-tokens)
4. [Components](#components)
5. [Usage Guidelines](#usage-guidelines)
6. [CSS Classes Reference](#css-classes-reference)
7. [API Reference](#api-reference)

---

## 🎯 Overview

The HOXBOX Motion Design System provides a unified motion language across all platforms:
- Android
- iOS
- Web (Admin Dashboard, Frontend)
- All Theme Modes

### Design Principles

1. **Theme-Aware**: Every animation adapts to the current theme mode
2. **Consistent Timing**: Duration multipliers ensure consistent feel across themes
3. **Semantic Motion**: Animations communicate meaning (success, error, loading, etc.)
4. **Performance First**: CSS-based animations for GPU acceleration

---

## 🎨 Theme Motion Personalities

### BOY MODE - Strong, Fast, Sharp, Cyber/Gaming

| Aspect | Value |
|--------|-------|
| Speed | ⚡ Fastest (0.7x multiplier) |
| Feel | Sharp, responsive, gaming-inspired |
| Easing | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Glow | Blue (#3B82F6) energy effects |
| Particle Colors | `#3B82F6`, `#60A5FA`, `#93C5FD`, `#BFDBFE` |

**Usage:**
- Interactive buttons
- Quick transitions
- Energy-based progress bars

### GIRL MODE - Soft, Playful, Cute, Elastic

| Aspect | Value |
|--------|-------|
| Speed | 🐢 Slowest (1.5x multiplier) |
| Feel | Bouncy, playful, kawaii-inspired |
| Easing | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Glow | Pink (#EC4899) sparkles |
| Particle Colors | `#EC4899`, `#F472B6`, `#FBCFE8`, `#FCE7F3` |

**Usage:**
- Like buttons (extra bounce)
- Celebratory animations
- Liquid-style progress bars

### FEMBOY MODE - Premium, Elegant, Soft Dark, Luxury

| Aspect | Value |
|--------|-------|
| Speed | ⚖️ Balanced (1.0x multiplier) |
| Feel | Smooth, luxurious, sophisticated |
| Easing | `cubic-bezier(0.16, 1, 0.3, 1)` |
| Glow | Purple (#8B5CF6) aura |
| Particle Colors | `#8B5CF6`, `#A78BFA`, `#C4B5FD`, `#DDD6FE` |

**Usage:**
- Modal transitions
- Card hover effects
- Premium button states

---

## 📊 Motion Tokens

### Duration Tokens

```css
/* Token Name → CSS Variable → Tailwind Class */
--motion-duration-instant → 50-100ms → duration-[50ms]
--motion-duration-fast → 100-200ms → duration-100/duration-200
--motion-duration-normal → 200-400ms → duration-200/duration-400
--motion-duration-slow → 350-600ms → duration-350/duration-600
--motion-duration-xslow → 500-800ms → duration-500/duration-800
```

### Easing Tokens

```css
/* Token Name → CSS Variable */
--motion-easing-default → cubic-bezier(0.4, 0, 0.2, 1)
--motion-easing-smooth → cubic-bezier(0.25, 0.1, 0.25, 1)
--motion-easing-sharp → cubic-bezier(0.4, 0, 0.6, 1)
--motion-easing-bounce → cubic-bezier(0.34, 1.56, 0.64, 1)
--motion-easing-spring → cubic-bezier(0.68, -0.55, 0.265, 1.55)
--motion-easing-premium → cubic-bezier(0.16, 1, 0.3, 1)
--motion-easing-elastic → cubic-bezier(0.68, -0.6, 0.32, 1.6)
```

### Scale Tokens

```css
/* Token Name → Value */
--motion-scale-xs → 0.95-0.98
--motion-scale-sm → 0.90-0.95
--motion-scale-md → 0.85-0.90
--motion-scale-lg → 0.80-0.85
--motion-scale-xl → 0.75-0.80
```

---

## 🧩 Components

### MotionButton

Base button component with theme-aware animations.

**Props:**
```typescript
interface MotionButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  glowOnHover?: boolean;
  bounceOnClick?: boolean;
}
```

**Usage:**
```tsx
<MotionButton 
  variant="primary"
  size="md"
  glowOnHover
  bounceOnClick
>
  Click Me
</MotionButton>
```

### MotionLikeButton

Premium like button with particle burst effect.

**Props:**
```typescript
interface MotionLikeButtonProps {
  liked?: boolean;
  count?: number;
  onToggle?: (liked: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
  showCount?: boolean;
}
```

**Behavior:**
1. On click: Scale down to 85%
2. Bounce up to 120%
3. Particle burst animation (8 particles)
4. Glow pulse effect
5. Scale back to 110% then 100%

**Usage:**
```tsx
<MotionLikeButton 
  liked={isLiked}
  count={1234}
  onToggle={handleToggle}
/>
```

### MotionShareButton

Subtle hover effects for share actions.

**Props:**
```typescript
interface MotionShareButtonProps {
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showLabel?: boolean;
}
```

**Behavior:**
- Opacity: 0.8 → 1.0 on hover
- translateY: 0 → -2px on hover
- Subtle glow effect
- NO aggressive bounce

**Usage:**
```tsx
<MotionShareButton 
  size="md"
  showLabel
/>
```

### MotionOrderButton

Purchase button with state morphing.

**Props:**
```typescript
interface MotionOrderButtonProps {
  state?: 'idle' | 'processing' | 'success' | 'error';
  onClick?: () => void;
  disabled?: boolean;
  children?: React.ReactNode;
}
```

**States:**

| State | Visual | Animation |
|-------|--------|-----------|
| Idle | Primary gradient + shine sweep | Hover: scale 1.02 |
| Processing | Pulsing background | Rotating icon |
| Success | Green background | Bounce + checkmark |
| Error | Red background | Shake + X mark |

**Usage:**
```tsx
<MotionOrderButton 
  state={orderState}
  onClick={handlePurchase}
>
  💰 Purchase
</MotionOrderButton>
```

### MotionCard

Animated card with theme-aware hover effects.

**Props:**
```typescript
interface MotionCardProps {
  hoverable?: boolean;
  glowOnHover?: boolean;
  liftOnHover?: boolean;
  animated?: boolean;
}
```

**Behavior:**
- Lift: translateY -4px
- Scale: 1.02
- Shadow: Theme-colored glow
- Border: Theme accent on hover

### MotionProgressBar

Theme-specific progress animations.

| Theme | Animation |
|-------|-----------|
| Boy | Energy flow (gradient sliding) |
| Girl | Liquid wave (border-radius morphing) |
| Femboy | Gradient aura pulse (box-shadow breathing) |

**Props:**
```typescript
interface MotionProgressBarProps {
  value: number; // 0-100
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}
```

### MotionModal

Smooth modal with backdrop and content animations.

**Props:**
```typescript
interface MotionModalProps {
  isOpen: boolean;
  onClose: () => void;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closable?: boolean;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  animated?: boolean;
}
```

**Animations:**
- Backdrop: Fade in 300ms
- Content: Scale 0.9 → 1.0 + translateY 20px → 0
- Exit: Reverse animations (200ms)

### MotionToast

Notification toast with entrance/exit animations.

**Props:**
```typescript
interface MotionToastProps {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  action?: { label: string; onClick: () => void };
}
```

---

## 📖 Usage Guidelines

### ✅ DO

1. **Use theme-aware components** - Always use Motion components instead of raw CSS
2. **Respect motion preferences** - Use `prefers-reduced-motion` for accessibility
3. **Keep durations consistent** - Use token values, not arbitrary numbers
4. **Test all themes** - Verify animations look good in Boy, Girl, and Femboy modes

### ❌ DON'T

1. **Don't override animation properties** - Let the theme handle timing
2. **Don't use hardcoded colors** - Use CSS variables for glow effects
3. **Don't animate layout properties** - Animate transform/opacity only for performance
4. **Don't mix animation libraries** - Stick to HOXBOX Motion System

### Animation Performance

```css
/* ✅ GOOD - GPU accelerated */
transform: scale(1.1);
opacity: 0.5;

/* ❌ BAD - Causes layout repaints */
width: 100%;
margin-left: 10px;
```

---

## 🎨 CSS Classes Reference

### Fade Animations
```html
<div class="motion-fade-in">...</div>
<div class="motion-fade-out">...</div>
```

### Scale Animations
```html
<div class="motion-scale-in">...</div>
<div class="motion-scale-out">...</div>
<div class="motion-bounce-in">...</div>
```

### Slide Animations
```html
<div class="motion-slide-up">...</div>
<div class="motion-slide-down">...</div>
```

### Continuous Animations
```html
<div class="motion-pulse">...</div>
<div class="motion-spin">...</div>
<div class="motion-float">...</div>
```

### Hover Effects
```html
<button class="motion-scale-hover">...</button>
<div class="motion-lift-hover">...</div>
<div class="motion-glow-hover">...</div>
```

### Button States
```html
<button class="motion-like">...</button>
<button class="motion-share-btn">...</button>
<button class="motion-order-btn processing">...</button>
<button class="motion-order-btn success">...</button>
<button class="motion-order-btn error">...</button>
```

### Progress Bars
```html
<div class="motion-progress">
  <div class="motion-progress-fill" style="width: 75%"></div>
</div>
```

### Cards
```html
<div class="motion-card">...</div>
```

### Modals
```html
<div class="motion-modal-backdrop">...</div>
<div class="motion-modal-content">...</div>
```

### Tabs
```html
<button class="motion-tab active">...</button>
```

### Inputs
```html
<input class="motion-input" />
```

---

## 🔌 API Reference

### useThemeMotion

```tsx
import { useThemeMotion } from './motion';

function MyComponent() {
  const { mode, setMode, motion } = useThemeMotion();
  
  console.log('Current theme:', mode);
  console.log('Motion config:', motion);
  // { durationMultiplier: 1.0, easing: '...', effects: {...} }
}
```

### useMotionCSS

```tsx
import { useMotionCSS } from './motion';

function MyComponent() {
  const { duration, easing, glow, particles } = useMotionCSS();
  
  return (
    <div style={{
      animationDuration: duration.normal,
      animationTimingFunction: easing,
      boxShadow: `0 0 20px ${glow.color}`
    }}>
      {particles.map(color => (
        <span key={color} style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}
```

### useMotionDuration

```tsx
import { useMotionDuration } from './motion';

function MyComponent() {
  const fastDuration = useMotionDuration(100); // Returns adjusted value
  // Boy: 70, Femboy: 100, Girl: 150
}
```

### ThemeMotionProvider

```tsx
import { ThemeMotionProvider, MotionButton } from './motion';

function App() {
  const handleThemeChange = (mode) => {
    console.log('Theme changed to:', mode);
  };
  
  return (
    <ThemeMotionProvider 
      initialMode="femboy"
      onModeChange={handleThemeChange}
    >
      <MotionButton>Hello</MotionButton>
    </ThemeMotionProvider>
  );
}
```

---

## 🚀 Quick Start

### 1. Import CSS

```tsx
// In your root layout or App.tsx
import './shared-design-system/motion/animations.css';
```

### 2. Wrap Your App

```tsx
import { ThemeMotionProvider } from './motion';

function App() {
  return (
    <ThemeMotionProvider initialMode="femboy">
      {/* Your app content */}
    </ThemeMotionProvider>
  );
}
```

### 3. Use Components

```tsx
import { 
  MotionButton, 
  MotionLikeButton, 
  MotionCard,
  MotionProgressBar 
} from './motion';

function MyPage() {
  const [liked, setLiked] = useState(false);
  
  return (
    <MotionCard hoverable glowOnHover>
      <h2>Drama Title</h2>
      <MotionProgressBar value={75} showLabel />
      <MotionLikeButton 
        liked={liked} 
        count={1000}
        onToggle={setLiked}
      />
      <MotionButton glowOnHover>
        Watch Now
      </MotionButton>
    </MotionCard>
  );
}
```

---

## 📱 Platform-Specific Notes

### Web (React/TypeScript)
- Use `tailwind.config.js` plugin for custom utilities
- Import CSS file for keyframes

### Android (Jetpack Compose)
- Use `animateColorAsState()` for theme transitions
- Use `animateFloatAsState()` for scale/position
- Translate easing to Compose `spring()` or `tween()`

### iOS (SwiftUI)
- Use `.animation(.spring())` for bouncy effects
- Use `.animation(.easeInOut(duration:))` for smooth transitions
- Use `withAnimation` for state changes

---

## 🔧 Customization

### Adding Custom Animations

```css
@keyframes my-custom-animation {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.my-custom {
  animation: my-custom-animation var(--motion-duration-slow) var(--motion-easing-default);
}
```

### Overriding Theme Colors

```css
[data-theme="boy"] {
  --glow-color-boy: rgba(0, 113, 227, 0.6); /* iOS Blue */
}
```

---

## 🧪 Testing Checklist

- [ ] All buttons work in all themes
- [ ] Like button particle burst visible
- [ ] Progress bars show correct theme animation
- [ ] Modals animate smoothly
- [ ] Cards lift on hover
- [ ] Order button state transitions work
- [ ] Reduced motion preference respected
- [ ] No jank on mid-range devices
- [ ] Animations complete within token durations

---

## 📄 License

Part of HOXBOX Design System © 2026