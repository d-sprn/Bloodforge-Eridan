// src/data/quests/index.ts
import { DAILY_QUESTS } from './daily';
import { ERIDAN_QUESTS } from './eridan';
import { SHADOWHAVEN_QUESTS } from './shadowhaven';
import { IRONFORGE_QUESTS } from './ironforge';
import { PROFESSION_QUESTS } from './professionQuests';   // ← новый импорт

import type { Quest } from './types';

export const ALL_QUESTS: Quest[] = [
  ...DAILY_QUESTS,
  ...ERIDAN_QUESTS,
  ...SHADOWHAVEN_QUESTS,
  ...IRONFORGE_QUESTS,
  ...PROFESSION_QUESTS,        // ← добавили
];

export const getQuestsByCity = (cityId: string): Quest[] => {
  switch (cityId) {
    case 'eridan': return ERIDAN_QUESTS;
    case 'shadowhaven': return SHADOWHAVEN_QUESTS;
    case 'ironforge': return IRONFORGE_QUESTS;
    default: return DAILY_QUESTS;
  }
};

export const getDailyQuests = (): Quest[] => DAILY_QUESTS;

export const getProfessionQuests = (): Quest[] => PROFESSION_QUESTS;