// src/data/professions/types.ts

export type RaceId = 'human' | 'elf' | 'orc' | 'dark_elf';
export type BaseClassId = 'warrior' | 'mage';

export interface Profession {
  id: string;
  race: RaceId;
  baseClass: BaseClassId;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  levelRequired: number;
  icon: string;                    // путь к иконке
  bonuses: {
    strength?: number;
    agility?: number;
    endurance?: number;
    intelligence?: number;
    luck?: number;
  };
}