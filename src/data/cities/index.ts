// src/data/cities/index.ts
export * from './types';
export * from './eridan';
export * from './/shadowhaven';
export * from './ironforge';

import { eridanCity } from './eridan';
import { shadowhavenCity } from './/shadowhaven';
import { ironforgeCity } from './ironforge';

export const CITIES = {
  eridan: eridanCity,
  shadowhaven: shadowhavenCity,
  ironforge: ironforgeCity,
} as const;