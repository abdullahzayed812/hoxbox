/**
 * useCharacterEmotion Hook
 * Manage character emotional states
 */

import { useState, useCallback, useRef, useEffect } from 'react';
import { CharacterEmotion, UniverseType } from '../types/character.types';

interface UseCharacterEmotionOptions {
  defaultEmotion?: CharacterEmotion;
  autoCycle?: boolean;
  cycleInterval?: number;
}

export const useCharacterEmotion = (options: UseCharacterEmotionOptions = {}) => {
  const { defaultEmotion = 'idle', autoCycle = false, cycleInterval = 5000 } = options;

  const [currentEmotion, setCurrentEmotion] = useState<CharacterEmotion>(defaultEmotion);
  const emotionQueue = useRef<CharacterEmotion[]>([]);
  const timeoutRef = useRef<number>();

  // Emotion queue processing
  const queueEmotion = useCallback((emotion: CharacterEmotion, duration = 2000) => {
    emotionQueue.current.push(emotion);
    
    if (!timeoutRef.current) {
      processQueue();
    }
  }, []);

  const processQueue = useCallback(() => {
    if (emotionQueue.current.length === 0) {
      timeoutRef.current = undefined;
      return;
    }

    const nextEmotion = emotionQueue.current.shift();
    setCurrentEmotion(nextEmotion!);

    timeoutRef.current = window.setTimeout(() => {
      processQueue();
    }, 2000);
  }, []);

  // Manual emotion set
  const setEmotion = useCallback((emotion: CharacterEmotion) => {
    setCurrentEmotion(emotion);
  }, []);

  // Quick reactions
  const celebrate = useCallback(() => setEmotion('celebration'), [setEmotion]);
  const welcome = useCallback(() => setEmotion('welcome'), [setEmotion]);
  const goodbye = useCallback(() => setEmotion('goodbye'), [setEmotion]);
  const reward = useCallback(() => setEmotion('reward'), [setEmotion]);
  const excited = useCallback(() => setEmotion('excited'), [setEmotion]);
  const thinking = useCallback(() => setEmotion('thinking'), [setEmotion]);

  // Auto cycle emotions
  useEffect(() => {
    if (!autoCycle) return;

    const emotions: CharacterEmotion[] = ['idle', 'happy', 'curious', 'excited', 'idle'];
    let index = 0;

    const interval = setInterval(() => {
      setCurrentEmotion(emotions[index]);
      index = (index + 1) % emotions.length;
    }, cycleInterval);

    return () => clearInterval(interval);
  }, [autoCycle, cycleInterval]);

  // Cleanup
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return {
    currentEmotion,
    setEmotion,
    queueEmotion,
    celebrate,
    welcome,
    goodbye,
    reward,
    excited,
    thinking,
  };
};