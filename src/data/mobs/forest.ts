// src/data/mobs/forest.ts
import type { Mob } from './types';

export const forestMobs: Mob[] = [
  {
    id: 'forest_rat',
    name: { ru: 'Лесная крыса', en: 'Forest Rat' },
    level: 2,
    hp: 45,
    maxHp: 45,
    attack: 8,
    defense: 2,
    critChance: 5,
    dodgeChance: 12,
    goldDropMin: 3,
    goldDropMax: 8,
    exp: 14,
    description: { ru: 'Мелкая, но очень наглая тварь.', en: 'Small but very aggressive pest.' },
    imageUrl: '/mobs/forest_rat.webp',
    imagePrompt: 'modern lineage 2 style forest rat monster, small hunched body, sharp teeth, glowing red eyes, ragged fur, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'common_grass', chance: 40, minCount: 1, maxCount: 3 },
      { itemId: 'rusty_dagger', chance: 8 }
    ]
  },
  {
    id: 'wild_boar',
    name: { ru: 'Дикий кабан', en: 'Wild Boar' },
    level: 5,
    hp: 95,
    maxHp: 95,
    attack: 16,
    defense: 6,
    critChance: 8,
    dodgeChance: 5,
    goldDropMin: 12,
    goldDropMax: 25,
    exp: 38,
    description: { ru: 'Злой и упрямый. Любит таранить.', en: 'Angry and stubborn. Loves to charge.' },
    imageUrl: '/mobs/wild_boar.webp',
    imagePrompt: 'modern lineage 2 style wild boar monster, large aggressive boar with tusks, bristly fur, glowing yellow eyes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'boar_meat', chance: 65, minCount: 1, maxCount: 2 },
      { itemId: 'leather', chance: 45 }
    ]
  },
  {
    id: 'venom_spider',
    name: { ru: 'Ядовитый паук', en: 'Venomous Spider' },
    level: 8,
    hp: 70,
    maxHp: 70,
    attack: 14,
    defense: 4,
    critChance: 15,
    dodgeChance: 18,
    goldDropMin: 18,
    goldDropMax: 35,
    exp: 62,
    description: { ru: 'Плетёт липкие сети в тенях.', en: 'Weaves sticky webs in the shadows.' },
    imageUrl: '/mobs/venom_spider.webp',
    imagePrompt: 'modern lineage 2 style venomous spider monster, large black spider with red markings, glowing green eyes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'spider_silk', chance: 55 },
      { itemId: 'poison_gland', chance: 30 }
    ]
  }
];