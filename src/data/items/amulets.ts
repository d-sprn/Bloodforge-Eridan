// src/data/items/amulets.ts
import type { Item } from './types';

export const amulets: Item[] = [
  {
    id: "bone_amulet",
    name: { ru: "Амулет из кости", en: "Bone Amulet" },
    description: { 
      ru: "Простой амулет из кости животного. Приносит немного удачи.", 
      en: "Simple animal bone amulet. Brings a bit of luck." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/bone_amulet.webp",
    price: 55,
    sellPrice: 22,
    levelRequired: 3,
    rarity: "common",
    bonuses: { luck: 4, hp: 15 },
    prompt: "modern lineage 2 bone amulet, carved bone pendant on leather cord with simple rune, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "iron_pendant",
    name: { ru: "Железный медальон", en: "Iron Pendant" },
    description: { 
      ru: "Крепкий железный медальон. Даёт небольшую защиту.", 
      en: "Sturdy iron pendant. Provides minor protection." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/iron_pendant.webp",
    price: 95,
    sellPrice: 38,
    levelRequired: 6,
    rarity: "common",
    bonuses: { defense: 5, strength: 3 },
    prompt: "modern lineage 2 iron pendant amulet, thick iron disc with engraved symbol on chain, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "silver_charm",
    name: { ru: "Серебряный талисман", en: "Silver Charm" },
    description: { 
      ru: "Серебряный талисман, повышающий сопротивление магии.", 
      en: "Silver charm that increases magic resistance." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/silver_charm.webp",
    price: 180,
    sellPrice: 72,
    levelRequired: 10,
    rarity: "common",
    bonuses: { intelligence: 6, defense: 4 },
    prompt: "modern lineage 2 silver charm amulet, elegant silver pendant with blue gem, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "thief_charm",
    name: { ru: "Амулет вора", en: "Thief's Charm" },
    description: { 
      ru: "Маленький амулет, помогающий избегать ударов.", 
      en: "Small charm that helps avoid strikes." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/thief_charm.webp",
    price: 320,
    sellPrice: 128,
    levelRequired: 14,
    rarity: "common",
    bonuses: { agility: 8, dodgeChance: 7 },
    prompt: "modern lineage 2 thief charm amulet, small silver pendant with eye symbol on dark chain, fantasy rogue style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "shadow_amulet",
    name: { ru: "Амулет теней", en: "Shadow Amulet" },
    description: { 
      ru: "Тёмный амулет, усиливающий скрытность.", 
      en: "Dark amulet that enhances stealth." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/shadow_amulet.webp",
    price: 580,
    sellPrice: 232,
    levelRequired: 18,
    rarity: "common",
    bonuses: { agility: 10, luck: 7, dodgeChance: 6 },
    prompt: "modern lineage 2 shadow amulet, black stone pendant with purple glowing rune on chain, fantasy assassin style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "holy_amulet",
    name: { ru: "Священный амулет", en: "Holy Amulet" },
    description: { 
      ru: "Золотой амулет с символом света, дающий защиту.", 
      en: "Golden amulet with symbol of light that provides protection." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/holy_amulet.webp",
    price: 920,
    sellPrice: 368,
    levelRequired: 22,
    rarity: "common",
    bonuses: { defense: 12, hp: 50, intelligence: 6 },
    prompt: "modern lineage 2 holy amulet, golden pendant with radiant cross symbol, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "frost_amulet",
    name: { ru: "Амулет мороза", en: "Frost Amulet" },
    description: { 
      ru: "Холодный амулет, замедляющий атаки врагов.", 
      en: "Cold amulet that slows enemy attacks." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/frost_amulet.webp",
    price: 1750,
    sellPrice: 700,
    levelRequired: 26,
    rarity: "common",
    bonuses: { intelligence: 12, defense: 8, critChance: 5 },
    prompt: "modern lineage 2 frost amulet, icy blue gem with frost patterns on silver chain, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "void_talisman",
    name: { ru: "Талисман Бездны", en: "Void Talisman" },
    description: { 
      ru: "Чёрный талисман, наполненный тёмной мощью.", 
      en: "Black talisman filled with dark power." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/void_talisman.webp",
    price: 3200,
    sellPrice: 1280,
    levelRequired: 30,
    rarity: "common",
    bonuses: { attack: 15, luck: 10, critChance: 9 },
    prompt: "modern lineage 2 void talisman amulet, black void-stone with crimson runes on dark chain, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "dragonblood_amulet",
    name: { ru: "Амулет драконьей крови", en: "Dragonblood Amulet" },
    description: { 
      ru: "Мощный амулет с каплей крови древнего дракона.", 
      en: "Powerful amulet containing a drop of ancient dragon blood." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/dragonblood_amulet.webp",
    price: 5200,
    sellPrice: 2080,
    levelRequired: 35,
    rarity: "common",
    bonuses: { attack: 18, strength: 12, hp: 80 },
    prompt: "modern lineage 2 dragonblood amulet, red glowing gem with dragon scale pattern on gold chain, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
  {
    id: "titan_heart",
    name: { ru: "Сердце Титана", en: "Titan Heart" },
    description: { 
      ru: "Легендарный амулет, излучающий нечеловеческую силу и стойкость.", 
      en: "Legendary amulet radiating inhuman strength and resilience." 
    },
    slot: "amulet",
    imageUrl: "/items/amulets/titan_heart.webp",
    price: 9800,
    sellPrice: 3920,
    levelRequired: 40,
    rarity: "common",
    bonuses: { strength: 20, endurance: 18, defense: 15 },
    prompt: "modern lineage 2 titan heart amulet, massive glowing red gem in ornate gold setting, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6"
  },
];

// Группировка по уровням
export const amuletsByLevel = amulets.reduce((acc, item) => {
  const lvl = item.levelRequired;
  if (!acc[lvl]) acc[lvl] = [];
  acc[lvl].push(item);
  return acc;
}, {} as Record<number, Item[]>);