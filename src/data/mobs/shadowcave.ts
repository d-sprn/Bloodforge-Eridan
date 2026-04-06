// src/data/mobs/shadowcave.ts
import type { Mob } from './types';

export const shadowcaveMobs: Mob[] = [
  {
    id: 'cave_bat',
    name: { ru: 'Пещерная летучая мышь', en: 'Cave Bat' },
    level: 12,
    hp: 110,
    maxHp: 110,
    attack: 18,
    defense: 5,
    critChance: 20,
    dodgeChance: 25,
    goldDropMin: 22,
    goldDropMax: 45,
    exp: 95,
    description: { ru: 'Быстрая и бесшумная.', en: 'Fast and silent.' },
    imageUrl: '/mobs/cave_bat.webp',
    imagePrompt: 'modern lineage 2 style cave bat monster, leathery wings, sharp fangs, glowing purple eyes, hanging upside down, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
  },
  {
    id: 'giant_spider',
    name: { ru: 'Гигантский паук', en: 'Giant Spider' },
    level: 15,
    hp: 160,
    maxHp: 160,
    attack: 22,
    defense: 8,
    critChance: 12,
    dodgeChance: 15,
    goldDropMin: 35,
    goldDropMax: 70,
    exp: 145,
    description: { ru: 'Плетёт огромные сети.', en: 'Weaves massive webs.' },
    imageUrl: '/mobs/giant_spider.webp',
    imagePrompt: 'modern lineage 2 style giant cave spider monster, massive body with red hourglass, multiple glowing red eyes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
  }
];