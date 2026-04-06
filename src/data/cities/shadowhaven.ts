// src/data/cities/shadowhaven.ts
import type { CityData } from './types';

export const shadowhavenCity: CityData = {
  id: 'shadowhaven',
  name: { ru: '', en: 'Shadowhaven' },
  background: '/bg/shadowhaven-bg.webp',

  sections: [
    {
      id: 'locations',
      type: 'locations',
      name: { ru: 'Локации города', en: 'City Locations' },
      description: { 
        ru: 'Тёмный город, полный древней магии и тайн.', 
        en: 'A dark city full of ancient magic and secrets.' 
      },
      imageUrl: '/locations/city-locations.png',
      items: [
        { 
          name: { ru: 'Таверна "Чёрный Ворон"', en: 'Black Raven Tavern' }, 
          path: '/city/shadowhaven/tavern',
          desc: { ru: 'Место, где собираются авантюристы и маги', en: 'A gathering place for adventurers and mages' }
        },
        { 
          name: { ru: 'Магическая лавка', en: 'Arcane Shop' }, 
          path: '/city/shadowhaven/shop',
          desc: { ru: 'Редкие артефакты и магические предметы', en: 'Rare artifacts and magical items' }
        },
        { 
          name: { ru: 'Тёмная кузница', en: 'Shadow Forge' }, 
          path: '/city/shadowhaven/forge',
          desc: { ru: 'Кузница, работающая с тёмными материалами', en: 'Forge working with dark materials' }
        },
        { 
          name: { ru: 'Алхимическая лаборатория', en: 'Alchemy Lab' }, 
          path: '/city/shadowhaven/alchemist',
          desc: { ru: 'Зелья и редкие эссенции', en: 'Potions and rare essences' }
        },
      ],
    },
    {
      id: 'npcs',
      type: 'npcs',
      name: { ru: 'Жители города', en: 'City NPCs' },
      description: { 
        ru: 'Загадочные обитатели города теней.', 
        en: 'Mysterious inhabitants of the shadow city.' 
      },
      imageUrl: '/locations/city-npcs.png',
      items: [
        { 
          name: { ru: 'Архивариус', en: 'Archivist' }, 
          path: '/dialog/archivist',
          desc: { ru: 'Хранитель древних знаний и легенд', en: 'Keeper of ancient knowledge and legends' }
        },
        { 
          name: { ru: 'Теневая стражница', en: 'Shadow Warden' }, 
          path: '/dialog/warden',
          desc: { ru: 'Охраняет покой города от тёмных сил', en: 'Protects the city from dark forces' }
        },
        { 
          name: { ru: 'Странствующий маг', en: 'Wandering Mage' }, 
          path: '/dialog/mage',
          desc: { ru: 'Ищет редкие артефакты и тайные знания', en: 'Seeks rare artifacts and secret knowledge' }
        },
      ],
    },
    {
      id: 'quests',
      type: 'quests',
      name: { ru: 'Доска заданий', en: 'Quest Board' },
      description: { 
        ru: 'Задания от обитателей города теней.', 
        en: 'Quests from the inhabitants of the shadow city.' 
      },
      imageUrl: '/locations/city-quests.png',
      items: [
        { 
          name: { ru: 'Доступные задания', en: 'Available Quests' }, 
          path: '/city/shadowhaven/quests',
          desc: { ru: 'Текущие задания Шэдоухейвена', en: 'Current Shadowhaven quests' }
        },
      ],
    },
  ],
};