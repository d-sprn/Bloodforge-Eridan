// src/data/mobs/forgotten-temple.ts
import type { Mob } from './types';

export const forgottenTempleMobs: Mob[] = [
  {
    id: 'skeleton_warrior',
    name: { ru: 'Скелет-воин', en: 'Skeleton Warrior' },
    level: 13,
    hp: 160,
    maxHp: 160,
    attack: 24,
    defense: 12,
    critChance: 10,
    dodgeChance: 8,
    goldDropMin: 30,
    goldDropMax: 55,
    exp: 95,
    description: { ru: 'Оживший скелет древнего стража храма.', en: 'Reanimated skeleton of an ancient temple guard.' },
    imageUrl: '/mobs/skeleton_warrior.webp',
    imagePrompt: 'modern lineage 2 style skeleton warrior monster, armed with rusty sword and shield, glowing blue eyes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'bone_fragment', chance: 80 },
      { itemId: 'rusty_sword', chance: 15 }
    ]
  },
  {
    id: 'temple_ghost',
    name: { ru: 'Храмовый призрак', en: 'Temple Ghost' },
    level: 15,
    hp: 120,
    maxHp: 120,
    attack: 28,
    defense: 6,
    critChance: 25,
    dodgeChance: 30,
    goldDropMin: 35,
    goldDropMax: 60,
    exp: 110,
    description: { ru: 'Неспокойный дух погибшего жреца.', en: 'Restless spirit of a fallen priest.' },
    imageUrl: '/mobs/temple_ghost.webp',
    imagePrompt: 'modern lineage 2 style temple ghost monster, translucent spectral figure with glowing eyes, tattered robes, thick black outlines, dark fantasy, isolated on white background, square composition --ar 1:1 --stylize 110 --v 6',
    dropItems: [
      { itemId: 'ectoplasm', chance: 60 },
      { itemId: 'soul_crystal', chance: 25 }
    ]
  }
];