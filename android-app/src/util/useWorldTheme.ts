import { useAuthStore } from '../stores/authStore';

const WORLD_THEME = {
  classic: {
    colors: { background: '#0D0D0D', card: 'rgba(255,255,255,0.05)' },
    theme: { primary: '#E50914', glass: 'rgba(229,9,20,0.1)' },
  },
  boy: {
    colors: { background: '#0A0A1A', card: 'rgba(0,191,255,0.08)' },
    theme: { primary: '#00BFFF', glass: 'rgba(0,191,255,0.1)' },
  },
  girl: {
    colors: { background: '#1A0A1A', card: 'rgba(255,158,203,0.1)' },
    theme: { primary: '#FF9ECB', glass: 'rgba(255,158,203,0.15)' },
  },
  femboy: {
    colors: { background: '#1A0A0A', card: 'rgba(229,57,53,0.1)' },
    theme: { primary: '#E53935', glass: 'rgba(229,57,53,0.15)' },
  },
} as const;

export function useWorldTheme() {
  const world = useAuthStore(s => s.world);
  return WORLD_THEME[world as keyof typeof WORLD_THEME] ?? WORLD_THEME.classic;
}
