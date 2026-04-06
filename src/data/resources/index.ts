// src/data/resources/index.ts
import type { Resource } from './types';

// Все ресурсы в одном месте
export const ALL_RESOURCES: Resource[] = [
  // === ЛЕС (forest) ===
  {
    id: 'healing_herb',
    name: { ru: 'Целебная трава', en: 'Healing Herb' },
    description: { ru: 'Используется для простых зелий лечения', en: 'Used for basic healing potions' },
    imageUrl: '/items/resources/healing_herb.webp',
    prompt: 'modern lineage 2 style healing herb bundle, glowing green leaves, dark fantasy, highly detailed, cinematic lighting --ar 1:1 --stylize 110 --v 6',
    rarity: 'common',
    category: 'herb',
    sellPrice: 8,
    stackable: true,
    maxStack: 99,
  },
  {
    id: 'moon_mushroom',
    name: { ru: 'Лунный гриб', en: 'Moon Mushroom' },
    description: { ru: 'Светится в темноте, используется в зельях маны', en: 'Glows in the dark, used in mana potions' },
    imageUrl: '/items/resources/moon_mushroom.webp',
    prompt: 'modern lineage 2 style glowing blue mushroom, bioluminescent, dark forest floor, fantasy style --ar 1:1 --stylize 110 --v 6',
    rarity: 'uncommon',
    category: 'herb',
    sellPrice: 25,
    stackable: true,
    maxStack: 50,
  },
  {
    id: 'ancient_bark',
    name: { ru: 'Древняя кора', en: 'Ancient Bark' },
    description: { ru: 'Крепкая кора старых деревьев', en: 'Tough bark from ancient trees' },
    imageUrl: '/items/resources/ancient_bark.webp',
    prompt: 'modern lineage 2 style ancient tree bark, rough texture, dark fantasy --ar 1:1 --stylize 110 --v 6',
    rarity: 'common',
    category: 'wood',
    sellPrice: 12,
    stackable: true,
    maxStack: 99,
  },

  // === ПЕЩЕРА (shadowcave) ===
  {
    id: 'shadow_crystal',
    name: { ru: 'Кристалл тени', en: 'Shadow Crystal' },
    description: { ru: 'Используется в тёмной магии и крафте', en: 'Used in dark magic and crafting' },
    imageUrl: '/items/resources/shadow_crystal.webp',
    prompt: 'modern lineage 2 style glowing purple shadow crystal, dark cave, fantasy style --ar 1:1 --stylize 110 --v 6',
    rarity: 'uncommon',
    category: 'crystal',
    sellPrice: 45,
    stackable: true,
    maxStack: 40,
  },
  {
    id: 'iron_ore',
    name: { ru: 'Железная руда', en: 'Iron Ore' },
    description: { ru: 'Базовый материал для кузницы', en: 'Basic material for forging' },
    imageUrl: '/items/resources/iron_ore.webp',
    prompt: 'modern lineage 2 style iron ore chunk, metallic shine, dark fantasy --ar 1:1 --stylize 110 --v 6',
    rarity: 'common',
    category: 'ore',
    sellPrice: 15,
    stackable: true,
    maxStack: 99,
  },

  // === ГОРЫ (ironmountains) ===
  {
    id: 'mithril_ore',
    name: { ru: 'Мифриловая руда', en: 'Mithril Ore' },
    description: { ru: 'Редкая и ценная руда', en: 'Rare and valuable ore' },
    imageUrl: '/items/resources/mithril_ore.webp',
    prompt: 'modern lineage 2 style shining mithril ore, silver-blue glow, epic fantasy --ar 1:1 --stylize 110 --v 6',
    rarity: 'rare',
    category: 'ore',
    sellPrice: 120,
    stackable: true,
    maxStack: 30,
  },
  {
    id: 'frost_moss',
    name: { ru: 'Морозный мох', en: 'Frost Moss' },
    description: { ru: 'Растёт на холодных скалах', en: 'Grows on cold rocks' },
    imageUrl: '/items/resources/frost_moss.webp',
    prompt: 'modern lineage 2 style glowing blue frost moss on rock, icy fantasy --ar 1:1 --stylize 110 --v 6',
    rarity: 'uncommon',
    category: 'herb',
    sellPrice: 38,
    stackable: true,
    maxStack: 60,
  },
];

// Функция для получения ресурсов по локации
export const getResourcesByLocation = (locationId: string): Resource[] => {
  if (locationId === 'forest') {
    return ALL_RESOURCES.filter(r => ['healing_herb', 'moon_mushroom', 'ancient_bark'].includes(r.id));
  }
  if (locationId === 'shadowcave') {
    return ALL_RESOURCES.filter(r => ['shadow_crystal', 'iron_ore'].includes(r.id));
  }
  if (locationId === 'ironmountains' || locationId === 'mines') {
    return ALL_RESOURCES.filter(r => ['mithril_ore', 'frost_moss'].includes(r.id));
  }
  return [];
};