/**
 * useCharacterPresence Hook
 * Manage character presence state
 */

import { useState, useCallback, useEffect } from 'react';
import { UniverseType, CharacterEmotion } from '../types/character.types';

interface UseCharacterPresenceOptions {
  universe: UniverseType;
  autoHide?: boolean;
  hideDelay?: number;
}

export const useCharacterPresence = (options: UseCharacterPresenceOptions) => {
  const { universe, autoHide = false, hideDelay = 5000 } = options;

  const [isVisible, setIsVisible] = useState(true);
  const [currentEmotion, setCurrentEmotion] = useState<CharacterEmotion>('idle');
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto hide functionality
  useEffect(() => {
    if (autoHide) {
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, hideDelay);

      return () => clearTimeout(timer);
    }
  }, [autoHide, hideDelay]);

  // Show character
  const show = useCallback(() => {
    setIsAnimating(true);
    setIsVisible(true);
    setCurrentEmotion('entrance');
    
    setTimeout(() => {
      setCurrentEmotion('idle');
      setIsAnimating(false);
    }, 800);
  }, []);

  // Hide character
  const hide = useCallback(() => {
    setIsAnimating(true);
    setCurrentEmotion('exit');
    
    setTimeout(() => {
      setIsVisible(false);
      setIsAnimating(false);
    }, 600);
  }, []);

  // Change emotion
  const setEmotion = useCallback((emotion: CharacterEmotion) => {
    setCurrentEmotion(emotion);
  }, []);

  // Reaction triggers
  const react = useCallback((emotion: CharacterEmotion, duration = 2000) => {
    const previousEmotion = currentEmotion;
    setCurrentEmotion(emotion);
    
    setTimeout(() => {
      setCurrentEmotion(previousEmotion);
    }, duration);
  }, [currentEmotion]);

  return {
    isVisible,
    currentEmotion,
    isAnimating,
    universe,
    show,
    hide,
    setEmotion,
    react,
  };
};