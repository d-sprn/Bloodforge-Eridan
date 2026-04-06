// src/data/npcs/index.ts
import { ERIDAN_NPCS } from './eridan';
import { SHADOWHAVEN_NPCS } from './shadowhaven';
import { IRONFORGE_NPCS } from './ironforge';
import type { Npc } from './types';

export const ALL_NPCS: Npc[] = [
  ...ERIDAN_NPCS,
  ...SHADOWHAVEN_NPCS,
  ...IRONFORGE_NPCS,
];

// Главный экспорт для компонентов (самый удобный)
export const NPCS = ALL_NPCS;

export const getNpcsByCity = (cityId: string): Npc[] => {
  switch (cityId) {
    case 'eridan': return ERIDAN_NPCS;
    case 'shadowhaven': return SHADOWHAVEN_NPCS;
    case 'ironforge': return IRONFORGE_NPCS;
    default: return [];
  }
};

export const getNpcById = (id: string): Npc | undefined => {
  return ALL_NPCS.find(npc => npc.id === id);
};