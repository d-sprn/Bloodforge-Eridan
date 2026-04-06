// src/data/locations/shadowhaven.ts
import type { LocationConfig } from './types';

export const shadowhavenLocations: Record<string, LocationConfig> = {
  cave: {
    id: 'shadowcave',
    name: { ru: 'Пещера Теней', en: 'Shadow Cave' },
    description: { ru: 'Тёмные сырые пещеры, полные опасных существ и кристаллов.', en: 'Dark damp caves filled with dangerous creatures and crystals.' },
    background: '/bg/shadowcave-bg.webp',
    recommendedLevel: 11,
    icon: '/icons/locations/shadowcave.webp',

    huntZone: {
      name: { ru: 'Охота', en: 'Hunt' },
      description: { ru: 'Сражайтесь с обитателями пещер', en: 'Fight cave dwellers' },
      path: '/shadowcave/battle'
    },
    gatheringZone: {
      name: { ru: 'Сбор ресурсов', en: 'Gathering' },
      description: { ru: 'Добывайте светящиеся кристаллы и эссенцию', en: 'Mine glowing crystals and essence' },
      path: '/shadowcave/gathering'
    }
  },

  temple: {
    id: 'forgotten_temple',
    name: { ru: 'Забытый храм', en: 'Forgotten Temple' },
    description: { ru: 'Руины древнего храма, где всё ещё бродят стражи.', en: 'Ruins of an ancient temple still patrolled by guardians.' },
    background: '/bg/forgotten_temple-bg.webp',
    recommendedLevel: 18,
    icon: '/icons/locations/forgotten_temple.webp',

    huntZone: {
      name: { ru: 'Охота', en: 'Hunt' },
      description: { ru: 'Сражайтесь с древними стражами храма', en: 'Fight ancient temple guardians' },
      path: '/forgotten_temple/battle'
    },
    gatheringZone: {
      name: { ru: 'Сбор ресурсов', en: 'Gathering' },
      description: { ru: 'Ищите древние артефакты и реликвии', en: 'Search for ancient artifacts and relics' },
      path: '/forgotten_temple/gathering'
    }
  }
};