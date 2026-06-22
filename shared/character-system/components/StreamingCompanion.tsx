/**
 * HOXBOX STREAMING COMPANION
 * Character as Interactive Entertainment Layer
 * 
 * The companion reacts to streaming engagement events, content discovery,
 * and user progression to enhance content consumption experience.
 */

import React, { useCallback, useState } from 'react';
import { CinematicCharacter } from './CinematicCharacter';
import { CharacterAction } from '../types/character.types';
import { UniverseType } from '../../world-system/types/world.types';

interface StreamingCompanionProps {
  /** Active universe (boy/girl/femboy) */
  universe: UniverseType;
  /** Show companion on screen */
  visible?: boolean;
  /** Size of companion */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Auto-hide after content completion */
  autoHideAfterEvent?: boolean;
  className?: string;
}

interface StreamingEvent {
  type: CharacterAction;
  contentMetadata?: {
    title?: string;
    episodeNumber?: number;
    seriesName?: string;
  };
  duration?: number;
}

/**
 * Streaming engagement hook
 * Manages character reactions to streaming events
 */
export const useStreamingCompanion = (initialUniverse: UniverseType) => {
  const [currentAction, setCurrentAction] = useState<CharacterAction>('welcome');
  const [isAnimating, setIsAnimating] = useState(false);
  const [contentMetadata, setContentMetadata] = useState<StreamingEvent['contentMetadata']>();

  const triggerEvent = useCallback((event: StreamingEvent) => {
    setIsAnimating(true);
    setCurrentAction(event.type);
    if (event.contentMetadata) {
      setContentMetadata(event.contentMetadata);
    }
  }, []);

  const handleAnimationComplete = useCallback(() => {
    setIsAnimating(false);
    setCurrentAction('idle');
  }, []);

  return {
    currentAction,
    isAnimating,
    contentMetadata,
    triggerEvent,
    handleAnimationComplete,
  };
};

/**
 * Streaming Companion Component
 * Interactive character that reacts to content engagement
 */
export const StreamingCompanion: React.FC<StreamingCompanionProps> = ({
  universe,
  visible = true,
  size = 'md',
  autoHideAfterEvent = false,
  className = '',
}) => {
  const companion = useStreamingCompanion(universe);

  if (!visible) return null;

  return (
    <div
      className={`streaming-companion streaming-companion-${universe} ${className}`}
      style={{
        width: '100%',
        minHeight: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <CinematicCharacter
        universe={universe}
        action={companion.currentAction}
        size={size}
        showWorldParticles={true}
        showAura={true}
        contentMetadata={companion.contentMetadata}
        onActionComplete={companion.handleAnimationComplete}
      />
    </div>
  );
};

/**
 * Usage Examples for Streaming Events
 */

export const StreamingEventExamples = {
  /**
   * User enters browsing/discovery mode
   */
  startBrowsing: (): StreamingEvent => ({
    type: 'browsing',
    contentMetadata: {
      seriesName: 'Discovery Mode',
    },
  }),

  /**
   * User starts watching a series
   */
  startWatching: (title: string, seriesName: string): StreamingEvent => ({
    type: 'watching',
    contentMetadata: {
      title,
      seriesName,
    },
    duration: 800,
  }),

  /**
   * Episode playback completes
   */
  episodeCompleted: (episodeNumber: number, seriesName: string): StreamingEvent => ({
    type: 'episode_completed',
    contentMetadata: {
      episodeNumber,
      seriesName,
    },
    duration: 1200,
  }),

  /**
   * User claims viewing reward (coins, XP, achievement)
   */
  rewardClaimed: (rewardType: string): StreamingEvent => ({
    type: 'reward_claimed',
    contentMetadata: {
      title: `${rewardType} Reward!`,
    },
    duration: 1200,
  }),

  /**
   * User subscribes or activates premium
   */
  subscriptionActivated: (tier: string): StreamingEvent => ({
    type: 'subscription_activated',
    contentMetadata: {
      title: `${tier} Subscription Active!`,
    },
    duration: 1200,
  }),

  /**
   * Trending content discovered
   */
  trendingDiscovered: (title: string, category: string): StreamingEvent => ({
    type: 'trending_discovered',
    contentMetadata: {
      title: `🔥 ${title}`,
      seriesName: `Trending in ${category}`,
    },
    duration: 1000,
  }),

  /**
   * Personalized recommendation
   */
  recommendationReceived: (title: string): StreamingEvent => ({
    type: 'recommendation',
    contentMetadata: {
      title: `Recommended for you: ${title}`,
    },
    duration: 900,
  }),

  /**
   * First-time user welcome
   */
  userWelcomed: (userName: string): StreamingEvent => ({
    type: 'welcome',
    contentMetadata: {
      title: `Welcome, ${userName}!`,
      seriesName: 'Ready to explore?',
    },
    duration: 1000,
  }),
};

/**
 * Streaming Companion Integration Hook
 * Simplifies event triggering with semantic API
 */
export interface StreamingCompanionAPI {
  welcome: (userName: string) => void;
  startBrowsing: () => void;
  startWatching: (title: string, seriesName: string) => void;
  episodeCompleted: (episodeNumber: number, seriesName: string) => void;
  claimReward: (rewardType: string) => void;
  activateSubscription: (tier: string) => void;
  discoverTrending: (title: string, category: string) => void;
  recommendContent: (title: string) => void;
  reset: () => void;
}

export const useStreamingCompanionAPI = (
  triggerEvent: (event: StreamingEvent) => void
): StreamingCompanionAPI => ({
  welcome: (userName) =>
    triggerEvent(StreamingEventExamples.userWelcomed(userName)),
  startBrowsing: () =>
    triggerEvent(StreamingEventExamples.startBrowsing()),
  startWatching: (title, seriesName) =>
    triggerEvent(StreamingEventExamples.startWatching(title, seriesName)),
  episodeCompleted: (episodeNumber, seriesName) =>
    triggerEvent(StreamingEventExamples.episodeCompleted(episodeNumber, seriesName)),
  claimReward: (rewardType) =>
    triggerEvent(StreamingEventExamples.rewardClaimed(rewardType)),
  activateSubscription: (tier) =>
    triggerEvent(StreamingEventExamples.subscriptionActivated(tier)),
  discoverTrending: (title, category) =>
    triggerEvent(StreamingEventExamples.trendingDiscovered(title, category)),
  recommendContent: (title) =>
    triggerEvent(StreamingEventExamples.recommendationReceived(title)),
  reset: () => triggerEvent({ type: 'idle' }),
});

export default StreamingCompanion;
