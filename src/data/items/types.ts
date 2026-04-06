// src/data/items/types.ts
export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic';

export type Slot =
  | 'helmet'
  | 'chest'
  | 'gloves'
  | 'boots'
  | 'weapon'
  | 'shield'
  | 'cloak'
  | 'ring'
  | 'amulet';

export type ItemType = 'equipment' | 'consumable' | 'resource' | 'material';

export interface Item {
  id: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };

  slot?: Slot;
  type?: ItemType;                    // ← ОБЯЗАТЕЛЬНОЕ поле
  instanceId?: string;
  imageUrl: string;
  prompt: string;

  price: number;
  sellPrice: number;

  levelRequired: number;
  rarity: Rarity;

  // Бонусы
  bonuses?: Partial<{
    strength: number;
    agility: number;
    endurance: number;
    intelligence: number;
    luck: number;
    attack: number;
    defense: number;
    critChance: number;
    dodgeChance: number;
    hp: number;
    rage: number;
  }>;

  // Для стакающихся предметов (ресурсы, зелья)
  stackable?: boolean;
  count?: number;           // текущее количество в стаке
  maxStack?: number;        // максимум в одном стаке (по умолчанию 99)
}