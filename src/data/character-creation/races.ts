// src/data/character-creation/races.ts

export type RaceId = 'human' | 'elf' | 'orc' | 'dark_elf';
export type ClassId = 'warrior' | 'mage';

export interface RaceData {
  id: RaceId;
  name: { ru: string; en: string };
  emoji: string;
  description: { ru: string; en: string };
  baseStatsBonus: {
    strength: number;
    agility: number;
    endurance: number;
    intelligence: number;
    luck: number;
  };
}

export const RACES: RaceData[] = [
  {
    id: 'human',
    name: { ru: 'Человек', en: 'Human' },
    emoji: '🛡️',
    description: { ru: 'Универсальная раса. Баланс во всём.', en: 'Versatile race. Balance in everything.' },
    baseStatsBonus: { strength: 1, agility: 1, endurance: 1, intelligence: 0, luck: 1 },
  },
  {
    id: 'elf',
    name: { ru: 'Эльф', en: 'Elf' },
    emoji: '🌿',
    description: { ru: 'Грациозные и мудрые. Сильны в магии.', en: 'Graceful and wise. Strong in magic.' },
    baseStatsBonus: { strength: -1, agility: 2, endurance: 0, intelligence: 2, luck: 1 },
  },
  {
    id: 'orc',
    name: { ru: 'Орк', en: 'Orc' },
    emoji: '⚔️',
    description: { ru: 'Мощные воины. Высокая сила и выносливость.', en: 'Powerful warriors. High strength and endurance.' },
    baseStatsBonus: { strength: 3, agility: -1, endurance: 2, intelligence: -2, luck: 0 },
  },
  {
    id: 'dark_elf',
    name: { ru: 'Тёмный эльф', en: 'Dark Elf' },
    emoji: '🌑',
    description: { ru: 'Хитрые и жестокие. Мастера теней.', en: 'Cunning and ruthless. Masters of shadows.' },
    baseStatsBonus: { strength: 0, agility: 2, endurance: -1, intelligence: 2, luck: 1 },
  },
];

export const CLASSES = [
  {
    id: 'warrior' as ClassId,
    name: { ru: 'Воин', en: 'Warrior' },
    emoji: '🛡️',
    description: { ru: 'Мастер ближнего боя', en: 'Melee combat master' },
    baseStatsBonus: { strength: 4, agility: 1, endurance: 3, intelligence: -1, luck: 0 },
  },
  {
    id: 'mage' as ClassId,
    name: { ru: 'Маг', en: 'Mage' },
    emoji: '🔮',
    description: { ru: 'Мастер заклинаний', en: 'Spell master' },
    baseStatsBonus: { strength: -1, agility: 1, endurance: 0, intelligence: 5, luck: 2 },
  },
];