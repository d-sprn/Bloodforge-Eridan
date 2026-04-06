// src/data/mobs/types.ts
export interface Mob {
  id: string;
  name: { ru: string; en: string };
  level: number;
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  critChance: number;
  dodgeChance: number;

  goldDropMin: number;
  goldDropMax: number;
  exp: number;

  description: { ru: string; en: string };
  imageUrl: string;
  imagePrompt: string;        // промт для генерации аватарки моба
  dropItems?: Array<{         // возможный дроп
    itemId: string;
    chance: number;           // вероятность в процентах
    minCount?: number;
    maxCount?: number;
  }>;
}