// src/data/locations/ironforge.ts
import type { LocationConfig } from './types';

export const ironforgeLocations: Record<string, LocationConfig> = {
  ironpeaks: {
    id: 'ironpeaks',
    name: { ru: 'Горные пики', en: 'Iron Peaks' },
    description: { ru: 'Высокие острые горы с сильными ветрами и опасными хищниками.', en: 'High sharp mountains with strong winds and dangerous predators.' },
    background: '/bg/ironpeaks-bg.webp',
    recommendedLevel: 26,
    icon: '/icons/locations/ironpeaks.webp',

    huntZone: {
      name: { ru: 'Охота', en: 'Hunt' },
      description: { ru: 'Сражайтесь с горными созданиями', en: 'Fight mountain creatures' },
      path: '/ironpeaks/battle'
    },
    gatheringZone: {
      name: { ru: 'Сбор ресурсов', en: 'Gathering' },
      description: { ru: 'Добывайте железную руду и горные травы', en: 'Mine iron ore and mountain herbs' },
      path: '/ironpeaks/gathering'
    }
  },

  mines: {
    id: 'ancient_mines',
    name: { ru: 'Древние рудники', en: 'Ancient Mines' },
    description: { ru: 'Заброшенные глубокие шахты, полные сокровищ и опасностей.', en: 'Abandoned deep mines full of treasures and dangers.' },
    background: '/bg/ancient_mines-bg.webp',
    recommendedLevel: 32,
    icon: '/icons/locations/ancient_mines.webp',

    huntZone: {
      name: { ru: 'Охота', en: 'Hunt' },
      description: { ru: 'Сражайтесь с подземными существами', en: 'Fight underground creatures' },
      path: '/ancient_mines/battle'
    },
    gatheringZone: {
      name: { ru: 'Сбор ресурсов', en: 'Gathering' },
      description: { ru: 'Добывайте редкие металлы и самоцветы', en: 'Mine rare metals and gemstones' },
      path: '/ancient_mines/gathering'
    }
  }
};