/**
 * STREAMING COMPANION QUICK START
 * Simple integration examples for common streaming scenarios
 */

// ============================================
// BASIC USAGE
// ============================================

import { useStreamingCompanionAPI, useStreamingCompanion, StreamingCompanion } from '@shared/character-system';

// Scenario 1: Video Player Page
export function VideoPlayerPage() {
  const { triggerEvent } = useStreamingCompanion('boy'); // or 'girl' / 'femboy'
  const api = useStreamingCompanionAPI(triggerEvent);

  const handleEpisodeStart = () => {
    api.startWatching('Episode 5: The Final Battle', 'Attack on Titan');
  };

  const handleEpisodeEnd = () => {
    api.episodeCompleted(5, 'Attack on Titan');
  };

  return (
    <div>
      <VideoPlayer onPlay={handleEpisodeStart} onEnded={handleEpisodeEnd} />
      <StreamingCompanion universe="boy" visible={true} size="md" />
    </div>
  );
}

// ============================================
// DISCOVERY / BROWSE PAGE
// ============================================

export function DiscoveryPage() {
  const { triggerEvent } = useStreamingCompanion('girl');
  const api = useStreamingCompanionAPI(triggerEvent);

  return (
    <div>
      <TrendingSection
        onCardClick={(title, category) => 
          api.discoverTrending(title, category)
        }
      />
      
      <RecommendedSection
        onCardClick={(title) => 
          api.recommendContent(title)
        }
      />
      
      <BrowseSection
        onBrowseStart={() => api.startBrowsing()}
      />
      
      <StreamingCompanion universe="girl" visible={true} size="md" />
    </div>
  );
}

// ============================================
// REWARDS / ACHIEVEMENT PAGE
// ============================================

export function RewardsPage() {
  const { triggerEvent } = useStreamingCompanion('femboy');
  const api = useStreamingCompanionAPI(triggerEvent);

  const handleClaimCoins = async () => {
    const result = await claimCoinsReward();
    if (result.success) {
      api.claimReward('Coins Earned!');
    }
  };

  const handleUpgradeSubscription = async () => {
    const result = await upgradeSubscription('Premium Plus');
    if (result.success) {
      api.activateSubscription('Premium Plus');
    }
  };

  return (
    <div>
      <RewardCard
        title="Watch & Earn Coins"
        onClick={handleClaimCoins}
      />
      
      <SubscriptionCard
        tier="Premium Plus"
        onClick={handleUpgradeSubscription}
      />
      
      <StreamingCompanion universe="femboy" visible={true} size="lg" />
    </div>
  );
}

// ============================================
// HOME PAGE WITH WELCOME
// ============================================

export function HomePage({ isNewUser }) {
  const { triggerEvent } = useStreamingCompanion('girl');
  const api = useStreamingCompanionAPI(triggerEvent);

  useEffect(() => {
    if (isNewUser) {
      // Small delay for dramatic effect
      setTimeout(() => {
        api.welcome('Yuki');
      }, 500);
    }
  }, [isNewUser, api]);

  return (
    <div>
      <Hero />
      <RecommendedContent 
        onRecommendationClick={(title) => api.recommendContent(title)}
      />
      <ContinueWatching 
        onContinueClick={(title, series) => api.startWatching(title, series)}
      />
      <StreamingCompanion universe="girl" visible={true} size="md" />
    </div>
  );
}

// ============================================
// ADVANCED: CUSTOM CONTENT METADATA
// ============================================

export function AdvancedExample() {
  const { triggerEvent } = useStreamingCompanion('boy');

  const handleSpecialEvent = () => {
    triggerEvent({
      type: 'episode_completed',
      contentMetadata: {
        title: 'Season Finale',
        episodeNumber: 13,
        seriesName: 'Demon Slayer',
      },
      duration: 1500, // Custom duration
    });
  };

  return (
    <button onClick={handleSpecialEvent}>
      Mark Season as Completed
    </button>
  );
}

// ============================================
// AUDIO & PREFERENCES
// ============================================

import { useSound } from '@shared/immersive/sound-system/SoundSystem';

export function SettingsPage() {
  const { isMuted, setMuted, volume, setVolume } = useSound();

  return (
    <div>
      <h2>Companion Audio</h2>
      
      <button onClick={() => setMuted(!isMuted)}>
        {isMuted ? 'Enable' : 'Disable'} Companion Sounds
      </button>
      
      <input 
        type="range" 
        min="0" 
        max="1" 
        step="0.1"
        value={volume}
        onChange={(e) => setVolume(Number(e.target.value))}
      />
    </div>
  );
}

// ============================================
// STATE MANAGEMENT (Optional: Zustand Integration)
// ============================================

import create from 'zustand';

interface StreamingUIState {
  selectedCompanionUniverse: 'boy' | 'girl' | 'femboy';
  setSelectedUniverse: (universe: any) => void;
  companionVisible: boolean;
  setCompanionVisible: (visible: boolean) => void;
}

export const useStreamingUIStore = create<StreamingUIState>((set) => ({
  selectedCompanionUniverse: 'femboy',
  setSelectedUniverse: (universe) =>
    set({ selectedCompanionUniverse: universe }),
  companionVisible: true,
  setCompanionVisible: (visible) =>
    set({ companionVisible: visible }),
}));

export function UniverseSelector() {
  const { selectedCompanionUniverse, setSelectedUniverse } = useStreamingUIStore();

  return (
    <div>
      {(['boy', 'girl', 'femboy'] as const).map((universe) => (
        <button
          key={universe}
          onClick={() => setSelectedUniverse(universe)}
          style={{
            opacity: selectedCompanionUniverse === universe ? 1 : 0.5,
          }}
        >
          {universe === 'boy' && '⚡ KAISER'}
          {universe === 'girl' && '💕 SAKURA'}
          {universe === 'femboy' && '🎭 NEON'}
        </button>
      ))}
    </div>
  );
}

// ============================================
// EVENT TYPES & INTELLISENSE
// ============================================

import type {
  CharacterAction,
  StreamingCompanionAPI,
} from '@shared/character-system';

// All these are type-safe:
const actions: CharacterAction[] = [
  'idle',
  'browsing',
  'watching',
  'episode_completed',
  'reward_claimed',
  'subscription_activated',
  'trending_discovered',
  'welcome',
  'recommendation',
];

// ============================================
// STYLING (Optional CSS)
// ============================================

const StreamingCompanionStyles = `
  .streaming-companion {
    transition: opacity 0.3s ease;
  }

  .streaming-companion.streaming-companion-boy {
    /* Boy universe styling */
    --primary: #00D4FF;
  }

  .streaming-companion.streaming-companion-girl {
    /* Girl universe styling */
    --primary: #FFB7C5;
  }

  .streaming-companion.streaming-companion-femboy {
    /* Femboy universe styling */
    --primary: #B388FF;
  }

  /* Hide on mobile if needed */
  @media (max-width: 640px) {
    .streaming-companion {
      max-width: 200px;
      margin: 0 auto;
    }
  }
`;
