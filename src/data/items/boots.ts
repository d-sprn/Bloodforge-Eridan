// src/data/items/boots.ts
import type { Item } from './types';

export const boots: Item[] = [
  {
    id: "worn_sandals",
    name: { ru: "Поношенные сандалии", en: "Worn Sandals" },
    description: { 
      ru: "Ходить можно, а вот бегать уже сложно.", 
      en: "You can walk in them, but running is difficult." 
    },
    slot: "boots",
    imageUrl: "/items/boots/worn_sandals.webp",
    price: 25,
    sellPrice: 10,
    levelRequired: 1,
    rarity: "common",
    bonuses: { defense: 2, agility: 3 },
    prompt: "modern lineage 2 worn sandals boots, simple leather straps with worn soles, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "leather_boots",
    name: { ru: "Кожаные сапоги", en: "Leather Boots" },
    description: { 
      ru: "Прочные и удобные сапоги для долгих переходов.", 
      en: "Sturdy and comfortable boots for long journeys." 
    },
    slot: "boots",
    imageUrl: "/items/boots/leather_boots.webp",
    price: 68,
    sellPrice: 27,
    levelRequired: 4,
    rarity: "common",
    bonuses: { defense: 5, agility: 4, hp: 18 },
    prompt: "modern lineage 2 leather boots, brown high boots with buckles, sturdy fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "iron_greaves",
    name: { ru: "Железные поножи", en: "Iron Greaves" },
    description: { 
      ru: "Тяжёлые железные поножи, хорошо защищающие голени.", 
      en: "Heavy iron greaves that protect the shins well." 
    },
    slot: "boots",
    imageUrl: "/items/boots/iron_greaves.webp",
    price: 125,
    sellPrice: 50,
    levelRequired: 8,
    rarity: "common",
    bonuses: { defense: 9, hp: 25 },
    prompt: "modern lineage 2 iron greaves boots, metal plates over leather with knee guards, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "bandit_boots",
    name: { ru: "Сапоги разбойника", en: "Bandit Boots" },
    description: { 
      ru: "Лёгкие сапоги, подходящие для быстрых перемещений.", 
      en: "Light boots suitable for quick movement." 
    },
    slot: "boots",
    imageUrl: "/items/boots/bandit_boots.webp",
    price: 195,
    sellPrice: 78,
    levelRequired: 11,
    rarity: "common",
    bonuses: { defense: 6, agility: 8, luck: 3 },
    prompt: "modern lineage 2 bandit boots, dark leather with metal patches, fantasy rogue style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_striders",
    name: { ru: "Теневые ходули", en: "Shadow Striders" },
    description: { 
      ru: "Сапоги, почти бесшумные при ходьбе.", 
      en: "Boots that are almost silent when walking." 
    },
    slot: "boots",
    imageUrl: "/items/boots/shadow_striders.webp",
    price: 410,
    sellPrice: 164,
    levelRequired: 15,
    rarity: "common",
    bonuses: { defense: 7, agility: 12, luck: 5 },
    prompt: "modern lineage 2 shadow striders boots, black smoky leather with purple wisps trailing behind, fantasy assassin style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "knight_greaves",
    name: { ru: "Рыцарские поножи", en: "Knight Greaves" },
    description: { 
      ru: "Тяжёлые стальные поножи рыцаря.", 
      en: "Heavy steel greaves of a knight." 
    },
    slot: "boots",
    imageUrl: "/items/boots/knight_greaves.webp",
    price: 680,
    sellPrice: 272,
    levelRequired: 20,
    rarity: "common",
    bonuses: { defense: 14, strength: 6, hp: 40 },
    prompt: "modern lineage 2 knight greaves boots, polished steel leg armor with golden accents, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_boots",
    name: { ru: "Ледяные сапоги", en: "Frost Boots" },
    description: { 
      ru: "Сапоги, покрытые инеем, замедляющие врагов.", 
      en: "Boots covered in frost that slow down enemies." 
    },
    slot: "boots",
    imageUrl: "/items/boots/frost_boots.webp",
    price: 1320,
    sellPrice: 528,
    levelRequired: 24,
    rarity: "common",
    bonuses: { defense: 12, agility: 10, intelligence: 8 },
    prompt: "modern lineage 2 frost boots, icy blue plates with frost spikes and frozen mist, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_walkers",
    name: { ru: "Поступи Бездны", en: "Void Walkers" },
    description: { 
      ru: "Сапоги, позволяющие шагать сквозь тени.", 
      en: "Boots that allow stepping through shadows." 
    },
    slot: "boots",
    imageUrl: "/items/boots/void_walkers.webp",
    price: 2580,
    sellPrice: 1032,
    levelRequired: 28,
    rarity: "common",
    bonuses: { defense: 11, agility: 14, luck: 9 },
    prompt: "modern lineage 2 void walkers boots, black void-material with crimson cracks and ethereal smoke, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragonbone_boots",
    name: { ru: "Сапоги из драконьей кости", en: "Dragonbone Boots" },
    description: { 
      ru: "Мощные сапоги из кости древнего дракона.", 
      en: "Powerful boots made from ancient dragon bone." 
    },
    slot: "boots",
    imageUrl: "/items/boots/dragonbone_boots.webp",
    price: 3950,
    sellPrice: 1580,
    levelRequired: 33,
    rarity: "common",
    bonuses: { defense: 15, strength: 10, hp: 55 },
    prompt: "modern lineage 2 dragonbone boots, white bone plates with red glowing runes and dragon scale pattern, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "titan_boots",
    name: { ru: "Сапоги Титана", en: "Titan Boots" },
    description: { 
      ru: "Массивные сапоги, способные выдержать вес целой горы.", 
      en: "Massive boots capable of withstanding the weight of a mountain." 
    },
    slot: "boots",
    imageUrl: "/items/boots/titan_boots.webp",
    price: 8700,
    sellPrice: 3480,
    levelRequired: 38,
    rarity: "common",
    bonuses: { defense: 20, strength: 15, endurance: 12 },
    prompt: "modern lineage 2 titan boots, massive stone-metal plated leg armor with glowing runes, extremely heavy look, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням
export const bootsByLevel = boots.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);