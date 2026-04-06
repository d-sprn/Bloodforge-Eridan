// src/data/mobs/eastern-fields.ts
import type { Mob } from './types';

export const easternFieldsMobs: Mob[] = [
  {
    id: 'field_wolf',
    name: { ru: 'Полевой волк', en: 'Field Wolf' },
    level: 6,
    hp: 110,
    maxHp: 110,
    attack: 18,
    defense: 7,
    critChance: 12,
    dodgeChance: 15,
    goldDropMin: 15,
    goldDropMax: 28,
    exp: 45,
    description: { ru: 'Быстрый и хитрый хищник открытых полей.', en: 'Fast and cunning predator of the open fields.' },
    imageUrl: '/mobs/field_wolf.webp',
    imagePrompt: 'modern lineage 2 style field wolf monster, agile grey wolf with sharp fangs, glowing amber eyes, scarred fur, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'wolf_fur', chance: 70, minCount: 1, maxCount: 2 },
      { itemId: 'sharp_fang', chance: 40 }
    ]
  },
  {
    id: 'grassland_boar',
    name: { ru: 'Травяной кабан', en: 'Grassland Boar' },
    level: 9,
    hp: 145,
    maxHp: 145,
    attack: 22,
    defense: 10,
    critChance: 9,
    dodgeChance: 6,
    goldDropMin: 22,
    goldDropMax: 40,
    exp: 68,
    description: { ru: 'Крупный и агрессивный кабан, защищающий свою территорию.', en: 'Large and aggressive boar defending its territory.' },
    imageUrl: '/mobs/grassland_boar.webp',
    imagePrompt: 'modern lineage 2 style grassland boar monster, massive brown boar with long tusks, aggressive stance, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'boar_meat', chance: 75, minCount: 2, maxCount: 3 },
      { itemId: 'leather', chance: 60 }
    ]
  },
  {
    id: 'harvest_spider',
    name: { ru: 'Жнец-паук', en: 'Harvester Spider' },
    level: 11,
    hp: 95,
    maxHp: 95,
    attack: 20,
    defense: 5,
    critChance: 18,
    dodgeChance: 22,
    goldDropMin: 25,
    goldDropMax: 45,
    exp: 82,
    description: { ru: 'Паук, плетущий сети среди высокой травы.', en: 'Spider that weaves webs among tall grass.' },
    imageUrl: '/mobs/harvest_spider.webp',
    imagePrompt: 'modern lineage 2 style harvest spider monster, large spider with golden markings, glowing green eyes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'spider_silk', chance: 65 },
      { itemId: 'poison_gland', chance: 35 }
    ]
  }
];