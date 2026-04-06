// src/data/items/weapons.ts
import type { Item } from './types';

export const weapons: Item[] = [
  {
    id: "rusty_sword",
    name: { ru: "Ржавый меч", en: "Rusty Sword" },
    description: { 
      ru: "Старый, но всё ещё острый меч для новичков.", 
      en: "Old but still sharp sword for beginners." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/rusty_sword.webp",
    price: 45,
    sellPrice: 18,
    levelRequired: 1,
    rarity: "common",
    bonuses: { attack: 6, strength: 2 },
    prompt: "modern lineage 2 rusty sword weapon, simple iron blade with rust spots and wooden hilt, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "wooden_club",
    name: { ru: "Деревянная дубина", en: "Wooden Club" },
    description: { 
      ru: "Тяжёлая дубина, способная ломать кости.", 
      en: "Heavy club capable of breaking bones." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/wooden_club.webp",
    price: 55,
    sellPrice: 22,
    levelRequired: 3,
    rarity: "common",
    bonuses: { attack: 9, strength: 3 },
    prompt: "modern lineage 2 wooden club weapon, knotted wood with iron bands, brutal fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "iron_dagger",
    name: { ru: "Железный кинжал", en: "Iron Dagger" },
    description: { 
      ru: "Быстрый кинжал, удобный для ударов в спину.", 
      en: "Fast dagger convenient for backstabs." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/iron_dagger.webp",
    price: 80,
    sellPrice: 32,
    levelRequired: 5,
    rarity: "common",
    bonuses: { attack: 11, agility: 4, critChance: 5 },
    prompt: "modern lineage 2 iron dagger weapon, curved blade with leather wrapped handle, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "short_sword",
    name: { ru: "Короткий меч", en: "Short Sword" },
    description: { 
      ru: "Универсальный короткий меч для ближнего боя.", 
      en: "Versatile short sword for close combat." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/short_sword.webp",
    price: 160,
    sellPrice: 64,
    levelRequired: 8,
    rarity: "common",
    bonuses: { attack: 14, strength: 5 },
    prompt: "modern lineage 2 short sword weapon, straight steel blade with simple crossguard, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "bandit_axe",
    name: { ru: "Топор разбойника", en: "Bandit Axe" },
    description: { 
      ru: "Тяжёлый топор, удобный для мощных рубящих ударов.", 
      en: "Heavy axe good for powerful chopping strikes." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/bandit_axe.webp",
    price: 280,
    sellPrice: 112,
    levelRequired: 12,
    rarity: "common",
    bonuses: { attack: 18, strength: 7, critChance: 6 },
    prompt: "modern lineage 2 bandit axe weapon, large single-bladed axe with dark wood handle, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_blade",
    name: { ru: "Клинок теней", en: "Shadow Blade" },
    description: { 
      ru: "Тёмный клинок, почти невидимый в темноте.", 
      en: "Dark blade almost invisible in shadows." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/shadow_blade.webp",
    price: 520,
    sellPrice: 208,
    levelRequired: 16,
    rarity: "common",
    bonuses: { attack: 20, agility: 12, critChance: 10 },
    prompt: "modern lineage 2 shadow blade weapon, thin curved black blade with purple glow, fantasy assassin style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "knight_sword",
    name: { ru: "Рыцарский меч", en: "Knight Sword" },
    description: { 
      ru: "Классический длинный меч настоящего рыцаря.", 
      en: "Classic longsword of a true knight." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/knight_sword.webp",
    price: 850,
    sellPrice: 340,
    levelRequired: 21,
    rarity: "common",
    bonuses: { attack: 24, strength: 10, defense: 5 },
    prompt: "modern lineage 2 knight sword weapon, straight broad blade with golden crossguard and lion emblem, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_edge",
    name: { ru: "Ледяной клинок", en: "Frost Edge" },
    description: { 
      ru: "Холодный меч, замораживающий врагов при ударе.", 
      en: "Cold blade that freezes enemies on impact." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/frost_edge.webp",
    price: 1680,
    sellPrice: 672,
    levelRequired: 25,
    rarity: "common",
    bonuses: { attack: 28, intelligence: 12, critChance: 8 },
    prompt: "modern lineage 2 frost edge weapon, icy blue blade with frost patterns and glowing runes, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_reaver",
    name: { ru: "Разрушитель Бездны", en: "Void Reaver" },
    description: { 
      ru: "Чёрный меч, поглощающий души поверженных врагов.", 
      en: "Black sword that devours the souls of defeated enemies." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/void_reaver.webp",
    price: 3250,
    sellPrice: 1300,
    levelRequired: 29,
    rarity: "common",
    bonuses: { attack: 35, luck: 10, critChance: 12 },
    prompt: "modern lineage 2 void reaver weapon, serrated black blade with crimson cracks and tentacle-wrapped hilt, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragonbone_sword",
    name: { ru: "Меч из драконьей кости", en: "Dragonbone Sword" },
    description: { 
      ru: "Легендарный меч, вырезанный из кости древнего дракона.", 
      en: "Legendary sword carved from ancient dragon bone." 
    },
    slot: "weapon",
    imageUrl: "/items/weapons/dragonbone_sword.webp",
    price: 5200,
    sellPrice: 2080,
    levelRequired: 34,
    rarity: "common",
    bonuses: { attack: 40, strength: 15, hp: 70 },
    prompt: "modern lineage 2 dragonbone sword weapon, white bone blade with red glowing runes and dragon motif, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням
export const weaponsByLevel = weapons.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);