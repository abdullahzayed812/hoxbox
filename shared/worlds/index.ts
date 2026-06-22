/**
 * Worlds Theme Index
 * Export all world themes
 */

export { ClassicTheme } from './classic/classicTheme';
export { BoyTheme } from './boy/boyTheme';
export { GirlTheme } from './girl/girlTheme';
export { FemboyTheme } from './femboy/femboyTheme';

import { ClassicTheme } from './classic/classicTheme';
import { BoyTheme } from './boy/boyTheme';
import { GirlTheme } from './girl/girlTheme';
import { FemboyTheme } from './femboy/femboyTheme';

export const Worlds = {
  classic: ClassicTheme,
  boy: BoyTheme,
  girl: GirlTheme,
  femboy: FemboyTheme,
} as const;

export type WorldName = keyof typeof Worlds;
