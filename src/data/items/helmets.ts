// src/data/items/helmets.ts
import type { Item } from './types';

export const helmets: Item[] = [
  {
    id: "leather_cap",
    name: { ru: "Кожаный капюшон", en: "Leather Cap" },
    description: { 
      ru: "Простой кожаный капюшон, защищающий от ветра и мелких ран.", 
      en: "Simple leather hood protecting from wind and minor wounds." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/leather_cap.webp",
    price: 35,
    sellPrice: 14,
    levelRequired: 2,
    rarity: "common",
    bonuses: { defense: 3, hp: 12 },
    prompt: "modern lineage 2 leather cap helmet, simple stitched leather hood with straps, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "iron_helm",
    name: { ru: "Железный шлем", en: "Iron Helm" },
    description: { 
      ru: "Базовый железный шлем пехотинца. Надёжная защита головы.", 
      en: "Basic iron helm of a foot soldier. Reliable head protection." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/iron_helm.webp",
    price: 85,
    sellPrice: 34,
    levelRequired: 5,
    rarity: "common",
    bonuses: { defense: 7, hp: 18 },
    prompt: "modern lineage 2 iron helm, rounded metal bowl with nose guard, fantasy armor, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "chain_coif",
    name: { ru: "Кольчужный капюшон", en: "Chain Coif" },
    description: { 
      ru: "Лёгкий кольчужный капюшон, хорошо защищает от рубящих ударов.", 
      en: "Light chainmail coif, good protection against slashing blows." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/chain_coif.webp",
    price: 120,
    sellPrice: 48,
    levelRequired: 7,
    rarity: "common",
    bonuses: { defense: 9, agility: 2 },
    prompt: "modern lineage 2 chain coif helmet, detailed chainmail hood, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "brigandine_helm",
    name: { ru: "Бригандинный шлем", en: "Brigandine Helm" },
    description: { 
      ru: "Укреплённый шлем с металлическими пластинами.", 
      en: "Reinforced helm with metal plates." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/brigandine_helm.webp",
    price: 210,
    sellPrice: 84,
    levelRequired: 10,
    rarity: "common",
    bonuses: { defense: 12, strength: 3 },
    prompt: "modern lineage 2 brigandine helm, metal plates over leather, fantasy armor, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_hood",
    name: { ru: "Капюшон теней", en: "Shadow Hood" },
    description: { 
      ru: "Тёмный капюшон, помогающий сливаться с тенями.", 
      en: "Dark hood that helps blend into shadows." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/shadow_hood.webp",
    price: 380,
    sellPrice: 152,
    levelRequired: 14,
    rarity: "common",
    bonuses: { defense: 8, agility: 7, luck: 3 },
    prompt: "modern lineage 2 shadow hood, dark flowing fabric with purple edges, fantasy assassin style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "knight_greathelm",
    name: { ru: "Рыцарский большой шлем", en: "Knight Greathelm" },
    description: { 
      ru: "Тяжёлый шлем рыцаря с узкой прорезью для глаз.", 
      en: "Heavy knight greathelm with narrow eye slit." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/knight_greathelm.webp",
    price: 650,
    sellPrice: 260,
    levelRequired: 18,
    rarity: "common",
    bonuses: { defense: 18, hp: 45, strength: 5 },
    prompt: "modern lineage 2 knight greathelm, closed heavy plate helm with cross slit, golden accents, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_crown",
    name: { ru: "Ледяная корона", en: "Frost Crown" },
    description: { 
      ru: "Холодный шлем, излучающий морозную ауру.", 
      en: "Cold helm radiating a frosty aura." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/frost_crown.webp",
    price: 1250,
    sellPrice: 500,
    levelRequired: 22,
    rarity: "common",
    bonuses: { defense: 15, intelligence: 8, critChance: 5 },
    prompt: "modern lineage 2 frost crown helmet, icy blue spikes and glowing runes, frozen mist, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_visage",
    name: { ru: "Забрало Бездны", en: "Void Visage" },
    description: { 
      ru: "Тёмное забрало, поглощающее свет и страх.", 
      en: "Dark visor that absorbs light and fear." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/void_visage.webp",
    price: 2450,
    sellPrice: 980,
    levelRequired: 26,
    rarity: "common",
    bonuses: { defense: 20, attack: 10, luck: 6 },
    prompt: "modern lineage 2 void visage helmet, black metal with glowing purple slits, tentacle motifs, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragonbone_helm",
    name: { ru: "Шлем из драконьей кости", en: "Dragonbone Helm" },
    description: { 
      ru: "Редкий шлем из кости древнего дракона.", 
      en: "Rare helm made from ancient dragon bone." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/dragonbone_helm.webp",
    price: 3800,
    sellPrice: 1520,
    levelRequired: 30,
    rarity: "common",
    bonuses: { defense: 22, strength: 12, hp: 60 },
    prompt: "modern lineage 2 dragonbone helm, white bone plates with red runes, dragon motif, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "titan_crown",
    name: { ru: "Корона Титана", en: "Titan Crown" },
    description: { 
      ru: "Легендарный шлем, излучающий нечеловеческую мощь.", 
      en: "Legendary helm radiating inhuman power." 
    },
    slot: "helmet",
    imageUrl: "/items/helmets/titan_crown.webp",
    price: 7200,
    sellPrice: 2880,
    levelRequired: 35,
    rarity: "common",
    bonuses: { defense: 28, strength: 18, endurance: 15 },
    prompt: "modern lineage 2 titan crown helmet, massive ornate crown with glowing golden runes, heavy plate, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням (удобно для магазина)
export const helmetsByLevel = helmets.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);