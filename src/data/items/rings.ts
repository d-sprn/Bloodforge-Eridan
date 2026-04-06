// src/data/items/rings.ts
import type { Item } from './types';

export const rings: Item[] = [
  {
    id: "copper_ring",
    name: { ru: "Медное кольцо", en: "Copper Ring" },
    description: { 
      ru: "Простое медное кольцо с небольшим магическим эффектом.", 
      en: "Simple copper ring with a minor magical effect." 
    },
    slot: "ring",
    imageUrl: "/items/rings/copper_ring.webp",
    price: 45,
    sellPrice: 18,
    levelRequired: 3,
    rarity: "common",
    bonuses: { attack: 2, hp: 10 },
    prompt: "modern lineage 2 copper ring, simple copper band with small green gem, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "iron_ring",
    name: { ru: "Железное кольцо", en: "Iron Ring" },
    description: { 
      ru: "Крепкое железное кольцо, дающее небольшую защиту.", 
      en: "Sturdy iron ring that provides minor protection." 
    },
    slot: "ring",
    imageUrl: "/items/rings/iron_ring.webp",
    price: 90,
    sellPrice: 36,
    levelRequired: 6,
    rarity: "common",
    bonuses: { defense: 4, hp: 15 },
    prompt: "modern lineage 2 iron ring, thick iron band with rivet details, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "silver_signet",
    name: { ru: "Серебряный перстень", en: "Silver Signet" },
    description: { 
      ru: "Серебряный перстень с гравировкой, повышающий удачу.", 
      en: "Silver signet ring with engraving that increases luck." 
    },
    slot: "ring",
    imageUrl: "/items/rings/silver_signet.webp",
    price: 160,
    sellPrice: 64,
    levelRequired: 9,
    rarity: "common",
    bonuses: { luck: 6, agility: 3 },
    prompt: "modern lineage 2 silver signet ring, elegant silver band with engraved symbol, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "bandit_signet",
    name: { ru: "Перстень грабителя", en: "Bandit Signet" },
    description: { 
      ru: "Перстень с черепом, увеличивающий шанс критического удара.", 
      en: "Skull signet ring that increases critical strike chance." 
    },
    slot: "ring",
    imageUrl: "/items/rings/bandit_signet.webp",
    price: 280,
    sellPrice: 112,
    levelRequired: 13,
    rarity: "common",
    bonuses: { critChance: 7, attack: 5 },
    prompt: "modern lineage 2 bandit signet ring, black metal with skull engraving and red gem eye, fantasy rogue style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_ring",
    name: { ru: "Кольцо теней", en: "Shadow Ring" },
    description: { 
      ru: "Тёмное кольцо, помогающее скрываться в тенях.", 
      en: "Dark ring that helps hide in shadows." 
    },
    slot: "ring",
    imageUrl: "/items/rings/shadow_ring.webp",
    price: 520,
    sellPrice: 208,
    levelRequired: 17,
    rarity: "common",
    bonuses: { agility: 9, dodgeChance: 8, luck: 5 },
    prompt: "modern lineage 2 shadow ring, black metal band with purple glowing rune, fantasy assassin style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "knight_signet",
    name: { ru: "Рыцарский перстень", en: "Knight Signet" },
    description: { 
      ru: "Золотой перстень с гербом рыцарского ордена.", 
      en: "Golden signet ring with the knight order's emblem." 
    },
    slot: "ring",
    imageUrl: "/items/rings/knight_signet.webp",
    price: 780,
    sellPrice: 312,
    levelRequired: 21,
    rarity: "common",
    bonuses: { strength: 7, defense: 6, hp: 30 },
    prompt: "modern lineage 2 knight signet ring, gold band with lion emblem and red gem, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_ring",
    name: { ru: "Ледяное кольцо", en: "Frost Ring" },
    description: { 
      ru: "Кольцо, покрытое инеем, замедляющее врагов.", 
      en: "Ring covered in frost that slows down enemies." 
    },
    slot: "ring",
    imageUrl: "/items/rings/frost_ring.webp",
    price: 1580,
    sellPrice: 632,
    levelRequired: 25,
    rarity: "common",
    bonuses: { intelligence: 10, defense: 6, critChance: 5 },
    prompt: "modern lineage 2 frost ring, silver band with icy blue gem and frost patterns, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_signet",
    name: { ru: "Перстень Бездны", en: "Void Signet" },
    description: { 
      ru: "Чёрное кольцо, наполненное тёмной силой.", 
      en: "Black ring filled with dark power." 
    },
    slot: "ring",
    imageUrl: "/items/rings/void_signet.webp",
    price: 2950,
    sellPrice: 1180,
    levelRequired: 29,
    rarity: "common",
    bonuses: { attack: 12, luck: 9, critChance: 8 },
    prompt: "modern lineage 2 void signet ring, black void-metal with crimson glowing rune, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragon_eye",
    name: { ru: "Глаз дракона", en: "Dragon Eye" },
    description: { 
      ru: "Кольцо с крупным камнем, похожим на глаз дракона.", 
      en: "Ring with a large gem resembling a dragon's eye." 
    },
    slot: "ring",
    imageUrl: "/items/rings/dragon_eye.webp",
    price: 4800,
    sellPrice: 1920,
    levelRequired: 34,
    rarity: "common",
    bonuses: { attack: 15, strength: 10, intelligence: 8 },
    prompt: "modern lineage 2 dragon eye ring, gold band with large red-orange gem resembling dragon eye, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "titan_signet",
    name: { ru: "Перстень Титана", en: "Titan Signet" },
    description: { 
      ru: "Массивное кольцо, символизирующее огромную силу.", 
      en: "Massive ring symbolizing immense power." 
    },
    slot: "ring",
    imageUrl: "/items/rings/titan_signet.webp",
    price: 9200,
    sellPrice: 3680,
    levelRequired: 39,
    rarity: "common",
    bonuses: { strength: 18, defense: 12, endurance: 15 },
    prompt: "modern lineage 2 titan signet ring, heavy gold band with massive glowing rune, extremely powerful look, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням
export const ringsByLevel = rings.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);