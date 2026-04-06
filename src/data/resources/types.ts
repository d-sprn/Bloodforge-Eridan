// src/data/resources/types.ts
export interface Resource {
  id: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  imageUrl: string;
  prompt: string;           // для будущей генерации
  rarity: 'common' | 'uncommon' | 'rare' | 'epic';
  category: string;         // 'herb', 'ore', 'crystal', 'wood' и т.д.
  sellPrice: number;
  stackable: boolean;
  maxStack?: number;
}