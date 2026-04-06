// src/data/mobs/ironmountains.ts
import type { Mob } from './types';

export const ironpeaksMobs: Mob[] = [
  {
    id: 'mountain_goat',
    name: { ru: 'Горный козёл', en: 'Mountain Goat' },
    level: 22,
    hp: 280,
    maxHp: 280,
    attack: 25,
    defense: 14,
    critChance: 10,
    dodgeChance: 8,
    goldDropMin: 45,
    goldDropMax: 90,
    exp: 320,
    description: { ru: 'Агрессивный и быстрый.', en: 'Aggressive and fast.' },
    imageUrl: '/mobs/mountain_goat.webp',
    imagePrompt: 'modern lineage 2 style mountain goat monster, large curved horns, muscular body, glowing amber eyes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
  },
  {
    id: 'stone_gargoyle',
    name: { ru: 'Каменная горгулья', en: 'Stone Gargoyle' },
    level: 28,
    hp: 420,
    maxHp: 420,
    attack: 32,
    defense: 22,
    critChance: 8,
    dodgeChance: 5,
    goldDropMin: 80,
    goldDropMax: 160,
    exp: 680,
    description: { ru: 'Живое каменное изваяние.', en: 'Living stone statue.' },
    imageUrl: '/mobs/stone_gargoyle.webp',
    imagePrompt: 'modern lineage 2 style stone gargoyle monster, winged stone creature with glowing eyes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
  }
];