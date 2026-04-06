// src/data/mobs/ancient-mines.ts
import type { Mob } from './types';

export const ancientMinesMobs: Mob[] = [
  {
    id: 'mine_goblin',
    name: { ru: 'Шахтёр-гоблин', en: 'Mine Goblin' },
    level: 19,
    hp: 210,
    maxHp: 210,
    attack: 32,
    defense: 14,
    critChance: 14,
    dodgeChance: 18,
    goldDropMin: 45,
    goldDropMax: 80,
    exp: 145,
    description: { ru: 'Хитрый гоблин, обитающий в заброшенных шахтах.', en: 'Cunning goblin living in abandoned mines.' },
    imageUrl: '/mobs/mine_goblin.webp',
    imagePrompt: 'modern lineage 2 style mine goblin monster, small green goblin with pickaxe, glowing red eyes, ragged clothes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'copper_ore', chance: 70, minCount: 2, maxCount: 4 },
      { itemId: 'goblin_ear', chance: 30 }
    ]
  },
  {
    id: 'stone_golem',
    name: { ru: 'Каменный голем', en: 'Stone Golem' },
    level: 22,
    hp: 380,
    maxHp: 380,
    attack: 35,
    defense: 25,
    critChance: 5,
    dodgeChance: 4,
    goldDropMin: 70,
    goldDropMax: 120,
    exp: 220,
    description: { ru: 'Огромный голем, охраняющий глубины рудника.', en: 'Massive golem guarding the depths of the mine.' },
    imageUrl: '/mobs/stone_golem.webp',
    imagePrompt: 'modern lineage 2 style stone golem monster, large rocky humanoid with glowing core, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'stone_core', chance: 55 },
      { itemId: 'iron_ore', chance: 40, minCount: 1, maxCount: 3 }
    ]
  }
];