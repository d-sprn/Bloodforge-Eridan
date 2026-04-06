// src/data/locations/eridan.ts
import type { LocationConfig } from './types';

export const eridanLocations: Record<string, LocationConfig> = {
  forest: {
    id: 'forest',
    name: { ru: 'Лес Эридана', en: 'Eridan Forest' },
    description: { ru: 'Густой древний лес, полный диких зверей и целебных трав.', en: 'Dense ancient forest full of wild beasts and healing herbs.' },
    background: '/bg/forest-bg.webp',
    recommendedLevel: 1,
    icon: '/icons/locations/forest.webp',

    huntZone: {
      name: { ru: 'Охота', en: 'Hunt' },
      description: { ru: 'Сражайтесь с лесными существами', en: 'Fight forest creatures' },
      path: '/forest/battle'
      
    },
    gatheringZone: {
      name: { ru: 'Сбор ресурсов', en: 'Gathering' },
      description: { ru: 'Собирайте травы, грибы и древесину', en: 'Gather herbs, mushrooms and wood' },
      path: '/forest/gathering'
    }
  },

  fields: {
    id: 'eastern_fields',
    name: { ru: 'Восточные поля', en: 'Eastern Fields' },
    description: { ru: 'Открытые поля с высокой травой и мелкими монстрами.', en: 'Open fields with tall grass and small monsters.' },
    background: '/bg/eastern_fields-bg.webp',
    recommendedLevel: 4,
    icon: '/icons/locations/eastern_fields.webp',

    huntZone: {
      name: { ru: 'Охота', en: 'Hunt' },
      description: { ru: 'Сражайтесь с полевыми хищниками', en: 'Fight field predators' },
      path: '/eastern_fields/battle'
    },
    gatheringZone: {
      name: { ru: 'Сбор ресурсов', en: 'Gathering' },
      description: { ru: 'Собирайте зерно, цветы и лечебные растения', en: 'Gather grain, flowers and medicinal plants' },
      path: '/eastern_fields/gathering'
    }
  }
};