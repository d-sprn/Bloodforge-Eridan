// src/data/items/gloves.ts
import type { Item } from './types';

export const gloves: Item[] = [
  {
    id: "leather_gloves",
    name: { ru: "Кожаные перчатки", en: "Leather Gloves" },
    description: { 
      ru: "Простые кожаные перчатки. Не мешают держать оружие.", 
      en: "Simple leather gloves. Don't interfere with holding weapons." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/leather_gloves.webp",
    price: 32,
    sellPrice: 13,
    levelRequired: 2,
    rarity: "common",
    bonuses: { defense: 2, attack: 3, agility: 2 },
    prompt: "modern lineage 2 leather gloves, simple brown leather wraps with stitched seams, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "iron_gauntlets",
    name: { ru: "Железные рукавицы", en: "Iron Gauntlets" },
    description: { 
      ru: "Тяжёлые железные рукавицы, добавляющие силы удару.", 
      en: "Heavy iron gauntlets that add power to strikes." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/iron_gauntlets.webp",
    price: 95,
    sellPrice: 38,
    levelRequired: 6,
    rarity: "common",
    bonuses: { defense: 5, attack: 5, strength: 3 },
    prompt: "modern lineage 2 iron gauntlets, plated metal fingers with rivets, fantasy armor, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "chain_gloves",
    name: { ru: "Кольчужные перчатки", en: "Chain Gloves" },
    description: { 
      ru: "Кольчужные перчатки, хорошо защищающие кисти.", 
      en: "Chainmail gloves that protect the hands well." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/chain_gloves.webp",
    price: 145,
    sellPrice: 58,
    levelRequired: 9,
    rarity: "common",
    bonuses: { defense: 8, hp: 20 },
    prompt: "modern lineage 2 chain gloves, detailed chainmail hand protection, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "bandit_gloves",
    name: { ru: "Перчатки грабителя", en: "Bandit Gloves" },
    description: { 
      ru: "Лёгкие перчатки с открытыми пальцами, удобные для точных ударов.", 
      en: "Light gloves with open fingers, convenient for precise strikes." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/bandit_gloves.webp",
    price: 220,
    sellPrice: 88,
    levelRequired: 12,
    rarity: "common",
    bonuses: { attack: 7, agility: 6, critChance: 4 },
    prompt: "modern lineage 2 bandit gloves, dark leather with finger holes and small metal plates, fantasy rogue style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_grips",
    name: { ru: "Захваты теней", en: "Shadow Grips" },
    description: { 
      ru: "Тёмные перчатки, помогающие в скрытных атаках.", 
      en: "Dark gloves that aid in stealth attacks." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/shadow_grips.webp",
    price: 450,
    sellPrice: 180,
    levelRequired: 16,
    rarity: "common",
    bonuses: { attack: 9, agility: 10, luck: 5 },
    prompt: "modern lineage 2 shadow grips gloves, black smoky leather with purple wisps, fantasy assassin style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "knight_gauntlets",
    name: { ru: "Рыцарские рукавицы", en: "Knight Gauntlets" },
    description: { 
      ru: "Тяжёлые стальные рукавицы настоящего рыцаря.", 
      en: "Heavy steel gauntlets of a true knight." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/knight_gauntlets.webp",
    price: 720,
    sellPrice: 288,
    levelRequired: 20,
    rarity: "common",
    bonuses: { defense: 12, strength: 8, attack: 6 },
    prompt: "modern lineage 2 knight gauntlets, polished steel plated fingers with golden accents, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_claws",
    name: { ru: "Ледяные когти", en: "Frost Claws" },
    description: { 
      ru: "Замораживающие перчатки, покрытые инеем.", 
      en: "Freezing gloves covered in frost." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/frost_claws.webp",
    price: 1380,
    sellPrice: 552,
    levelRequired: 24,
    rarity: "common",
    bonuses: { attack: 14, intelligence: 9, critChance: 7 },
    prompt: "modern lineage 2 frost claws gloves, icy blue spikes and frost patterns with frozen mist, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_gauntlets",
    name: { ru: "Рукавицы Бездны", en: "Void Gauntlets" },
    description: { 
      ru: "Чёрные рукавицы, поглощающие силу врага при касании.", 
      en: "Black gauntlets that absorb enemy strength on contact." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/void_gauntlets.webp",
    price: 2650,
    sellPrice: 1060,
    levelRequired: 28,
    rarity: "common",
    bonuses: { attack: 16, defense: 10, luck: 8 },
    prompt: "modern lineage 2 void gauntlets gloves, black void-metal plates with crimson cracks and tentacle accents, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragonbone_grips",
    name: { ru: "Захваты из драконьей кости", en: "Dragonbone Grips" },
    description: { 
      ru: "Мощные перчатки из кости древнего дракона.", 
      en: "Powerful grips made from ancient dragon bone." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/dragonbone_grips.webp",
    price: 4150,
    sellPrice: 1660,
    levelRequired: 33,
    rarity: "common",
    bonuses: { attack: 18, strength: 12, hp: 50 },
    prompt: "modern lineage 2 dragonbone grips gloves, white bone plates with red glowing runes, dragon scale pattern, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "titan_fists",
    name: { ru: "Кулаки Титана", en: "Titan Fists" },
    description: { 
      ru: "Массивные рукавицы, способные сокрушать скалы.", 
      en: "Massive gauntlets capable of crushing rocks." 
    },
    slot: "gloves",
    imageUrl: "/items/gloves/titan_fists.webp",
    price: 9200,
    sellPrice: 3680,
    levelRequired: 38,
    rarity: "common",
    bonuses: { attack: 22, strength: 18, defense: 12 },
    prompt: "modern lineage 2 titan fists gloves, massive stone-metal plated gauntlets with glowing runes, extremely heavy look, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням
export const glovesByLevel = gloves.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);