// src/data/items/cloaks.ts
import type { Item } from './types';

export const cloaks: Item[] = [
  {
    id: "tattered_cloak",
    name: { ru: "Рваный плащ", en: "Tattered Cloak" },
    description: { 
      ru: "Старый потрёпанный плащ, который хоть немного согревает.", 
      en: "Old ragged cloak that at least provides some warmth." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/tattered_cloak.webp",
    price: 40,
    sellPrice: 16,
    levelRequired: 2,
    rarity: "common",
    bonuses: { defense: 2, agility: 3 },
    prompt: "modern lineage 2 tattered cloak, ragged dark brown cloth with torn edges, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "leather_mantle",
    name: { ru: "Кожаный плащ", en: "Leather Mantle" },
    description: { 
      ru: "Прочный кожаный плащ с капюшоном. Хорош для путешествий.", 
      en: "Sturdy leather cloak with a hood. Good for traveling." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/leather_mantle.webp",
    price: 95,
    sellPrice: 38,
    levelRequired: 5,
    rarity: "common",
    bonuses: { defense: 4, hp: 20, agility: 3 },
    prompt: "modern lineage 2 leather mantle cloak, dark brown leather with hood and simple clasp, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "traveler_cloak",
    name: { ru: "Плащ странника", en: "Traveler's Cloak" },
    description: { 
      ru: "Удобный плащ для долгих дорог.", 
      en: "Comfortable cloak for long journeys." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/traveler_cloak.webp",
    price: 140,
    sellPrice: 56,
    levelRequired: 8,
    rarity: "common",
    bonuses: { defense: 5, agility: 5 },
    prompt: "modern lineage 2 traveler cloak, long hooded cloak with patches, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "bandit_cloak",
    name: { ru: "Плащ разбойника", en: "Bandit Cloak" },
    description: { 
      ru: "Тёмный плащ, помогающий прятаться в тенях.", 
      en: "Dark cloak that helps hide in shadows." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/bandit_cloak.webp",
    price: 260,
    sellPrice: 104,
    levelRequired: 12,
    rarity: "common",
    bonuses: { defense: 4, agility: 9, luck: 4 },
    prompt: "modern lineage 2 bandit cloak, dark hooded cloak with patches and ragged bottom, fantasy rogue style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_mantle",
    name: { ru: "Мантия теней", en: "Shadow Mantle" },
    description: { 
      ru: "Плащ, который почти полностью сливается с темнотой.", 
      en: "Cloak that almost completely blends with darkness." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/shadow_mantle.webp",
    price: 480,
    sellPrice: 192,
    levelRequired: 16,
    rarity: "common",
    bonuses: { defense: 6, agility: 12, dodgeChance: 8 },
    prompt: "modern lineage 2 shadow mantle cloak, flowing black fabric with purple glowing edges, fantasy assassin style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "knight_cloak",
    name: { ru: "Рыцарский плащ", en: "Knight Cloak" },
    description: { 
      ru: "Красный плащ с гербом ордена рыцарей.", 
      en: "Red cloak with the knight order's emblem." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/knight_cloak.webp",
    price: 750,
    sellPrice: 300,
    levelRequired: 20,
    rarity: "common",
    bonuses: { defense: 8, strength: 6, hp: 40 },
    prompt: "modern lineage 2 knight cloak, long red fabric cloak with golden lion emblem and white fur trim, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_cape",
    name: { ru: "Ледяной плащ", en: "Frost Cape" },
    description: { 
      ru: "Плащ, покрытый инеем, замораживающий воздух вокруг.", 
      en: "Cloak covered in frost that freezes the air around." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/frost_cape.webp",
    price: 1480,
    sellPrice: 592,
    levelRequired: 24,
    rarity: "common",
    bonuses: { defense: 9, intelligence: 10, hp: 50 },
    prompt: "modern lineage 2 frost cape cloak, white-blue icy fabric with frost patterns and frozen edges, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_shroud",
    name: { ru: "Покров Бездны", en: "Void Shroud" },
    description: { 
      ru: "Чёрный плащ, часть урона которого растворяется в пустоте.", 
      en: "Black cloak through which part of the damage dissolves into the void." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/void_shroud.webp",
    price: 2950,
    sellPrice: 1180,
    levelRequired: 28,
    rarity: "common",
    bonuses: { defense: 10, agility: 12, luck: 10 },
    prompt: "modern lineage 2 void shroud cloak, black void-fabric with crimson cracks and tentacle-like frayed edges, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragonhide_cloak",
    name: { ru: "Плащ из драконьей кожи", en: "Dragonhide Cloak" },
    description: { 
      ru: "Редкий и очень прочный плащ из шкуры дракона.", 
      en: "Rare and extremely durable cloak made from dragon hide." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/dragonhide_cloak.webp",
    price: 4800,
    sellPrice: 1920,
    levelRequired: 33,
    rarity: "common",
    bonuses: { defense: 12, strength: 10, hp: 65 },
    prompt: "modern lineage 2 dragonhide cloak, dark scaled dragon leather with red-orange highlights and hood, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "titan_mantle",
    name: { ru: "Мантия Титана", en: "Titan Mantle" },
    description: { 
      ru: "Тяжёлый плащ, символизирующий неуязвимость и мощь.", 
      en: "Heavy mantle symbolizing invulnerability and power." 
    },
    slot: "cloak",
    imageUrl: "/items/cloaks/titan_mantle.webp",
    price: 9500,
    sellPrice: 3800,
    levelRequired: 38,
    rarity: "common",
    bonuses: { defense: 15, strength: 14, endurance: 12 },
    prompt: "modern lineage 2 titan mantle cloak, massive dark fabric with golden runes and heavy fur trim, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням
export const cloaksByLevel = cloaks.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);