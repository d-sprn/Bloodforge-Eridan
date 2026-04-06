// src/data/items/chests.ts
import type { Item } from './types';

export const chests: Item[] = [
  {
    id: "ragged_tunic",
    name: { ru: "Рваная туника", en: "Ragged Tunic" },
    description: { 
      ru: "Почти ничего не защищает, но хоть немного греет.", 
      en: "Barely protects, but at least keeps you warm." 
    },
    slot: "chest",
    imageUrl: "/items/chests/ragged_tunic.webp",
    price: 28,
    sellPrice: 11,
    levelRequired: 1,
    rarity: "common",
    bonuses: { defense: 4, hp: 15 },
    prompt: "modern lineage 2 ragged tunic chest armor, torn brown cloth with simple rope belt, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "leather_vest",
    name: { ru: "Кожаный жилет", en: "Leather Vest" },
    description: { 
      ru: "Стандартная защита для наёмников и путешественников.", 
      en: "Standard protection for mercenaries and travelers." 
    },
    slot: "chest",
    imageUrl: "/items/chests/leather_vest.webp",
    price: 65,
    sellPrice: 26,
    levelRequired: 4,
    rarity: "common",
    bonuses: { defense: 8, hp: 25 },
    prompt: "modern lineage 2 leather vest chest armor, brown leather plates with buckles, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "chainmail_shirt",
    name: { ru: "Кольчуга", en: "Chainmail Shirt" },
    description: { 
      ru: "Тяжёлая, но надёжная кольчужная рубаха.", 
      en: "Heavy but reliable chainmail shirt." 
    },
    slot: "chest",
    imageUrl: "/items/chests/chainmail_shirt.webp",
    price: 135,
    sellPrice: 54,
    levelRequired: 7,
    rarity: "common",
    bonuses: { defense: 12, hp: 35 },
    prompt: "modern lineage 2 chainmail shirt chest armor, linked iron rings, short sleeves, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "brigandine_jacket",
    name: { ru: "Бригандинный жакет", en: "Brigandine Jacket" },
    description: { 
      ru: "Укреплённый кожаный жакет с металлическими пластинами.", 
      en: "Reinforced leather jacket with metal plates." 
    },
    slot: "chest",
    imageUrl: "/items/chests/brigandine_jacket.webp",
    price: 240,
    sellPrice: 96,
    levelRequired: 11,
    rarity: "common",
    bonuses: { defense: 15, strength: 4 },
    prompt: "modern lineage 2 brigandine jacket chest armor, metal plates over leather, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_vest",
    name: { ru: "Жилет теней", en: "Shadow Vest" },
    description: { 
      ru: "Тёмный жилет, помогающий оставаться незаметным.", 
      en: "Dark vest that helps remain unseen." 
    },
    slot: "chest",
    imageUrl: "/items/chests/shadow_vest.webp",
    price: 420,
    sellPrice: 168,
    levelRequired: 15,
    rarity: "common",
    bonuses: { defense: 10, agility: 9, luck: 4 },
    prompt: "modern lineage 2 shadow vest chest armor, dark smoky leather with purple accents, fantasy assassin style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "knight_breastplate",
    name: { ru: "Рыцарский нагрудник", en: "Knight Breastplate" },
    description: { 
      ru: "Тяжёлый стальной нагрудник настоящего рыцаря.", 
      en: "Heavy steel breastplate of a true knight." 
    },
    slot: "chest",
    imageUrl: "/items/chests/knight_breastplate.webp",
    price: 780,
    sellPrice: 312,
    levelRequired: 19,
    rarity: "common",
    bonuses: { defense: 22, hp: 55, strength: 7 },
    prompt: "modern lineage 2 knight breastplate chest armor, polished steel with golden lion emblem, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_guard",
    name: { ru: "Ледяной панцирь", en: "Frost Guard" },
    description: { 
      ru: "Холодный панцирь, замедляющий атаки врагов.", 
      en: "Frosty armor that slows enemy attacks." 
    },
    slot: "chest",
    imageUrl: "/items/chests/frost_guard.webp",
    price: 1450,
    sellPrice: 580,
    levelRequired: 23,
    rarity: "common",
    bonuses: { defense: 19, intelligence: 10, hp: 70 },
    prompt: "modern lineage 2 frost guard chest armor, icy blue plates with frost patterns, frozen spikes, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_breastplate",
    name: { ru: "Нагрудник Бездны", en: "Void Breastplate" },
    description: { 
      ru: "Чёрный нагрудник, поглощающий часть полученного урона.", 
      en: "Black breastplate that absorbs part of incoming damage." 
    },
    slot: "chest",
    imageUrl: "/items/chests/void_breastplate.webp",
    price: 2650,
    sellPrice: 1060,
    levelRequired: 27,
    rarity: "common",
    bonuses: { defense: 24, attack: 12, luck: 5 },
    prompt: "modern lineage 2 void breastplate chest armor, black void-metal with crimson cracks, tentacle motifs, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragonbone_breastplate",
    name: { ru: "Нагрудник из драконьей кости", en: "Dragonbone Breastplate" },
    description: { 
      ru: "Мощный нагрудник из кости древнего дракона.", 
      en: "Powerful breastplate made from ancient dragon bone." 
    },
    slot: "chest",
    imageUrl: "/items/chests/dragonbone_breastplate.webp",
    price: 4200,
    sellPrice: 1680,
    levelRequired: 32,
    rarity: "common",
    bonuses: { defense: 26, strength: 14, hp: 85 },
    prompt: "modern lineage 2 dragonbone breastplate chest armor, white bone plates with red glowing runes, dragon scale pattern, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "titan_plate",
    name: { ru: "Титановый панцирь", en: "Titan Plate" },
    description: { 
      ru: "Легендарный тяжёлый панцирь, излучающий нечеловеческую силу.", 
      en: "Legendary heavy plate radiating inhuman power." 
    },
    slot: "chest",
    imageUrl: "/items/chests/titan_plate.webp",
    price: 8500,
    sellPrice: 3400,
    levelRequired: 38,
    rarity: "common",
    bonuses: { defense: 32, strength: 20, endurance: 18 },
    prompt: "modern lineage 2 titan plate chest armor, massive ornate plate with glowing golden runes, extremely heavy look, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням
export const chestsByLevel = chests.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);