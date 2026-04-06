// src/data/cities/eridan.ts
import type { CityData } from './types';

export const eridanCity: CityData = {
  id: 'eridan',
  name: { ru: 'Эридан', en: 'Eridan' },
  background: '/bg/eridan-bg.webp',

  sections: [
    {
      id: 'locations',
      type: 'locations',
      name: { ru: 'Локации города', en: 'City Locations' },
      description: { 
        ru: 'Места, где можно отдохнуть, поторговать и улучшить экипировку.', 
        en: 'Places to rest, trade and upgrade your gear.' 
      },
      imageUrl: '/locations/city-locations.png',
      items: [
        { 
          name: { ru: 'Таверна "Золотой Дракон"', en: 'Golden Dragon Tavern' }, 
          path: '/city/eridan/tavern',
          desc: { ru: 'Отдохнуть, послушать слухи и поесть', en: 'Rest, hear rumors and eat' }
        },
        { 
          name: { ru: 'Торговая лавка', en: 'Trading Shop' }, 
          path: '/city/eridan/shop',
          desc: { ru: 'Обычные товары и расходники', en: 'General goods and consumables' }
        },
        { 
          name: { ru: 'Кузница', en: 'Forge' }, 
          path: '/city/eridan/forge',
          desc: { ru: 'Улучшение и починка оружия и брони', en: 'Weapon and armor upgrade' }
        },
        { 
          name: { ru: 'Алхимик', en: 'Alchemist' }, 
          path: '/city/eridan/alchemist',
          desc: { ru: 'Зелья и редкие ингредиенты', en: 'Potions and rare ingredients' }
        },
      ],
    },
    {
      id: 'npcs',
      type: 'npcs',
      name: { ru: 'Жители города', en: 'City NPCs' },
      description: { 
        ru: 'Полезные персонажи, которые могут дать квесты и информацию.', 
        en: 'Useful characters who can give quests and information.' 
      },
      imageUrl: '/locations/city-npcs.png',
      items: [
        { 
          name: { ru: 'Хранитель города', en: 'City Keeper' }, 
          path: '/dialog/keeper',
          desc: { ru: 'Помогает новичкам и рассказывает о мире', en: 'Helps newcomers and explains the world' }
        },
        { 
          name: { ru: 'Главный стражник', en: 'Chief Guard' }, 
          path: '/dialog/guard',
          desc: { ru: 'Даёт задания на охрану города', en: 'Gives city patrol quests' }
        },
        { 
          name: { ru: 'Скиталец', en: 'Wanderer' }, 
          path: '/dialog/wanderer',
          desc: { ru: 'Знает много историй и редких сведений', en: 'Knows many stories and rare information' }
        },
      ],
    },
    {
      id: 'quests',
      type: 'quests',
      name: { ru: 'Доска заданий', en: 'Quest Board' },
      description: { 
        ru: 'Здесь появляются задания от жителей Эридана.', 
        en: 'Quests from the citizens of Eridan appear here.' 
      },
      imageUrl: '/locations/city-quests.png',
      items: [
        { 
          name: { ru: 'Доступные задания', en: 'Available Quests' }, 
          path: '/city/eridan/quests',
          desc: { ru: 'Текущие задания города', en: 'Current city quests' }
        },
      ],
    },
  ],
};