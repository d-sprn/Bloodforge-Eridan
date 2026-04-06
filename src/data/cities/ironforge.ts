// src/data/cities/ironforge.ts
import type { CityData } from './types';

export const ironforgeCity: CityData = {
  id: 'ironforge',
  name: { ru: 'Айронфордж', en: 'Ironforge' },
  background: '/bg/ironforge-bg.webp',

  sections: [
    {
      id: 'locations',
      type: 'locations',
      name: { ru: 'Локации города', en: 'City Locations' },
      description: { 
        ru: 'Горная крепость мастеров и воинов.', 
        en: 'Mountain fortress of masters and warriors.' 
      },
      imageUrl: '/locations/city-locations.png',
      items: [
        { 
          name: { ru: 'Великая кузница', en: 'Grand Forge' }, 
          path: '/city/ironforge/forge',
          desc: { ru: 'Лучшая кузница во всём Эридане', en: 'The best forge in all of Eridan' }
        },
        { 
          name: { ru: 'Торговая площадь', en: 'Trade Square' }, 
          path: '/city/ironforge/shop',
          desc: { ru: 'Оружие, доспехи и руда', en: 'Weapons, armor and ore' }
        },
        { 
          name: { ru: 'Таверна "Каменный Молот"', en: 'Stone Hammer Tavern' }, 
          path: '/city/ironforge/tavern',
          desc: { ru: 'Крепкое пиво и истории горняков', en: 'Strong beer and miners\' tales' }
        },
        { 
          name: { ru: 'Алхимическая мастерская', en: 'Alchemy Workshop' }, 
          path: '/city/ironforge/alchemist',
          desc: { ru: 'Зелья и взрывчатые вещества', en: 'Potions and explosives' }
        },
      ],
    },
    {
      id: 'npcs',
      type: 'npcs',
      name: { ru: 'Жители города', en: 'City NPCs' },
      description: { 
        ru: 'Суровые обитатели горной крепости.', 
        en: 'Stern inhabitants of the mountain fortress.' 
      },
      imageUrl: '/locations/city-npcs.png',
      items: [
        { 
          name: { ru: 'Мастер-кузнец', en: 'Master Blacksmith' }, 
          path: '/dialog/blacksmith',
          desc: { ru: 'Легендарный кузнец Айронфорджа', en: 'Legendary blacksmith of Ironforge' }
        },
        { 
          name: { ru: 'Командир стражи', en: 'Guard Commander' }, 
          path: '/dialog/commander',
          desc: { ru: 'Защищает город от горных тварей', en: 'Protects the city from mountain beasts' }
        },
        { 
          name: { ru: 'Горный разведчик', en: 'Mountain Scout' }, 
          path: '/dialog/scout',
          desc: { ru: 'Знает все тайные тропы в горах', en: 'Knows all secret paths in the mountains' }
        },
      ],
    },
    {
      id: 'quests',
      type: 'quests',
      name: { ru: 'Доска заданий', en: 'Quest Board' },
      description: { 
        ru: 'Задания от жителей горной крепости.', 
        en: 'Quests from the inhabitants of the mountain fortress.' 
      },
      imageUrl: '/locations/city-quests.png',
      items: [
        { 
          name: { ru: 'Доступные задания', en: 'Available Quests' }, 
          path: '/city/ironforge/quests',
          desc: { ru: 'Текущие задания Айронфорджа', en: 'Current Ironforge quests' }
        },
      ],
    },
  ],
};