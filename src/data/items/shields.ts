// src/data/items/shields.ts
import type { Item } from './types';

export const shields: Item[] = [
  {
    id: "wooden_shield",
    name: { ru: "Деревянный щит", en: "Wooden Shield" },
    description: { 
      ru: "Простая деревянная доска с ручкой. Лучше, чем ничего.", 
      en: "Simple wooden board with a handle. Better than nothing." 
    },
    slot: "shield",
    imageUrl: "/items/shields/wooden_shield.webp",
    price: 50,
    sellPrice: 20,
    levelRequired: 3,
    rarity: "common",
    bonuses: { defense: 6, hp: 15 },
    prompt: "modern lineage 2 wooden shield, round rough wooden board with iron rim and simple handle, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "iron_buckler",
    name: { ru: "Железный баклер", en: "Iron Buckler" },
    description: { 
      ru: "Маленький круглый железный щит. Лёгкий и крепкий.", 
      en: "Small round iron shield. Light and sturdy." 
    },
    slot: "shield",
    imageUrl: "/items/shields/iron_buckler.webp",
    price: 110,
    sellPrice: 44,
    levelRequired: 6,
    rarity: "common",
    bonuses: { defense: 9, hp: 20 },
    prompt: "modern lineage 2 iron buckler shield, small round metal shield with central boss and leather straps, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "heater_shield",
    name: { ru: "Гербовый щит", en: "Heater Shield" },
    description: { 
      ru: "Классический треугольный щит с гербом.", 
      en: "Classic triangular shield with a coat of arms." 
    },
    slot: "shield",
    imageUrl: "/items/shields/heater_shield.webp",
    price: 180,
    sellPrice: 72,
    levelRequired: 9,
    rarity: "common",
    bonuses: { defense: 12, hp: 30 },
    prompt: "modern lineage 2 heater shield, triangular metal shield with lion emblem, fantasy knight style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "bandit_shield",
    name: { ru: "Щит разбойника", en: "Bandit Shield" },
    description: { 
      ru: "Лёгкий щит, удобный для быстрых движений.", 
      en: "Light shield convenient for quick movements." 
    },
    slot: "shield",
    imageUrl: "/items/shields/bandit_shield.webp",
    price: 240,
    sellPrice: 96,
    levelRequired: 12,
    rarity: "common",
    bonuses: { defense: 8, agility: 5, dodgeChance: 4 },
    prompt: "modern lineage 2 bandit shield, battered wooden shield with metal patches and dark paint, fantasy rogue style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_guard",
    name: { ru: "Страж теней", en: "Shadow Guard" },
    description: { 
      ru: "Полупрозрачный щит, часть ударов проходит сквозь тень.", 
      en: "Semi-translucent shield through which some blows pass." 
    },
    slot: "shield",
    imageUrl: "/items/shields/shadow_guard.webp",
    price: 520,
    sellPrice: 208,
    levelRequired: 16,
    rarity: "common",
    bonuses: { defense: 14, agility: 8, dodgeChance: 10 },
    prompt: "modern lineage 2 shadow guard shield, black smoky translucent shield with purple edges, ethereal fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "knight_tower_shield",
    name: { ru: "Башненный щит рыцаря", en: "Knight Tower Shield" },
    description: { 
      ru: "Большой тяжёлый щит, способный выдержать град стрел.", 
      en: "Large heavy shield capable of withstanding a hail of arrows." 
    },
    slot: "shield",
    imageUrl: "/items/shields/knight_tower_shield.webp",
    price: 850,
    sellPrice: 340,
    levelRequired: 21,
    rarity: "common",
    bonuses: { defense: 20, hp: 50, strength: 6 },
    prompt: "modern lineage 2 knight tower shield, tall rectangular metal shield with golden lion emblem, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_shield",
    name: { ru: "Ледяной щит", en: "Frost Shield" },
    description: { 
      ru: "Щит изо льда, замораживающий оружие врага при блоке.", 
      en: "Ice shield that freezes enemy weapons on block." 
    },
    slot: "shield",
    imageUrl: "/items/shields/frost_shield.webp",
    price: 1650,
    sellPrice: 660,
    levelRequired: 25,
    rarity: "common",
    bonuses: { defense: 18, intelligence: 10, hp: 60 },
    prompt: "modern lineage 2 frost shield, round shield of blue ice with frost patterns and frozen spikes, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_shield",
    name: { ru: "Щит Бездны", en: "Void Shield" },
    description: { 
      ru: "Чёрный щит, поглощающий часть полученного урона.", 
      en: "Black shield that absorbs part of incoming damage." 
    },
    slot: "shield",
    imageUrl: "/items/shields/void_shield.webp",
    price: 2950,
    sellPrice: 1180,
    levelRequired: 29,
    rarity: "common",
    bonuses: { defense: 22, luck: 8, dodgeChance: 6 },
    prompt: "modern lineage 2 void shield, black void-material shield with crimson cracks and tentacle-like edges, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragonbone_shield",
    name: { ru: "Щит из драконьей кости", en: "Dragonbone Shield" },
    description: { 
      ru: "Прочный щит, вырезанный из кости древнего дракона.", 
      en: "Sturdy shield carved from ancient dragon bone." 
    },
    slot: "shield",
    imageUrl: "/items/shields/dragonbone_shield.webp",
    price: 4600,
    sellPrice: 1840,
    levelRequired: 34,
    rarity: "common",
    bonuses: { defense: 25, strength: 12, hp: 75 },
    prompt: "modern lineage 2 dragonbone shield, white bone shield with red glowing runes and dragon scale pattern, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "titan_bulwark",
    name: { ru: "Бастион Титана", en: "Titan Bulwark" },
    description: { 
      ru: "Огромный щит, способный остановить целую армию.", 
      en: "Massive shield capable of stopping an entire army." 
    },
    slot: "shield",
    imageUrl: "/items/shields/titan_bulwark.webp",
    price: 9800,
    sellPrice: 3920,
    levelRequired: 40,
    rarity: "common",
    bonuses: { defense: 32, strength: 15, endurance: 18 },
    prompt: "modern lineage 2 titan bulwark shield, massive heavy tower shield with glowing golden runes, extremely sturdy look, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням
export const shieldsByLevel = shields.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);