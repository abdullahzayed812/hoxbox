/**
 * Character Mock Data
 * Sample character data for development
 */

export const mockCharacters = {
  boy: [
    {
      id: 'boy-hero',
      name: 'Hero',
      world: 'boy',
      baseImage: '/assets/characters/boy/hero.png',
      animations: ['idle', 'walk', 'run', 'jump', 'celebrate', 'wave', 'think', 'victory', 'sad', 'excited', 'welcome', 'goodbye'],
      emotions: ['happy', 'sad', 'excited', 'thinking', 'celebrating'],
    },
  ],
  girl: [
    {
      id: 'girl-hero',
      name: 'Heroine',
      world: 'girl',
      baseImage: '/assets/characters/girl/hero.png',
      animations: ['idle', 'walk', 'run', 'jump', 'celebrate', 'wave', 'think', 'victory', 'sad', 'excited', 'welcome', 'goodbye'],
      emotions: ['happy', 'sad', 'excited', 'thinking', 'celebrating'],
    },
  ],
  femboy: [
    {
      id: 'femboy-hero',
      name: 'Neko',
      world: 'femboy',
      baseImage: '/assets/characters/femboy/neko.png',
      animations: ['idle', 'walk', 'run', 'jump', 'celebrate', 'wave', 'think', 'victory', 'sad', 'excited', 'welcome', 'goodbye', 'sleep', 'play'],
      emotions: ['happy', 'sad', 'excited', 'thinking', 'celebrating', 'sleepy', 'playful'],
    },
  ],
};

export const mockAnimationPresets = {
  idle: { duration: 2000, loop: true },
  walk: { duration: 500, loop: true },
  run: { duration: 300, loop: true },
  jump: { duration: 600, loop: false },
  celebrate: { duration: 1500, loop: false },
  wave: { duration: 800, loop: false },
  think: { duration: 1000, loop: true },
  victory: { duration: 2000, loop: false },
  sad: { duration: 1000, loop: true },
  excited: { duration: 800, loop: false },
  welcome: { duration: 1200, loop: false },
  goodbye: { duration: 1000, loop: false },
};
