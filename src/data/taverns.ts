// src/data/taverns.ts

export interface TavernData {
  cityId: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  background: string;
  innkeeperName: { ru: string; en: string };
  greeting: { ru: string; en: string };
}

export const TAVERNS: Record<string, TavernData> = {
  eridan: {
    cityId: 'eridan',
    name: { ru: 'Таверна "Золотой Дракон"', en: 'Golden Dragon Tavern' },
    description: {
      ru: 'Самая известная и уютная таверна столицы. Здесь всегда тепло, вкусно и можно услышать свежие слухи.',
      en: 'The most famous and cozy tavern in the capital. Always warm, tasty, and full of fresh rumors.'
    },
    background: '/bg/eridan-tavern-bg.webp',
    innkeeperName: { ru: 'Хозяин Геральд', en: 'Innkeeper Gerald' },
    greeting: {
      ru: 'Добро пожаловать в "Золотой Дракон"! Что будешь пить, путник?',
      en: 'Welcome to the Golden Dragon! What will you drink, traveler?'
    }
  },
  shadowhaven: {
    cityId: 'shadowhaven',
    name: { ru: 'Таверна "Чёрный Ворон"', en: 'Black Raven Tavern' },
    description: {
      ru: 'Тёмная и загадочная таверна, где собираются маги и искатели тайн.',
      en: 'A dark and mysterious tavern where mages and seekers of secrets gather.'
    },
    background: '/bg/shadowhaven-tavern-bg.webp',
    innkeeperName: { ru: 'Хозяйка Селена', en: 'Innkeeper Selena' },
    greeting: {
      ru: 'Тише... Что тебе нужно в "Чёрном Вороне", странник?',
      en: 'Quiet... What do you need in the Black Raven, traveler?'
    }
  },
  ironforge: {
    cityId: 'ironforge',
    name: { ru: 'Таверна "Каменный Молот"', en: 'Stone Hammer Tavern' },
    description: {
      ru: 'Шумная и крепкая таверна горняков и воинов. Здесь всегда крепкое пиво и жаркое.',
      en: 'A loud and sturdy tavern of miners and warriors. Strong beer and hot food always available.'
    },
    background: '/bg/ironforge-tavern-bg.webp',
    innkeeperName: { ru: 'Хозяин Брок', en: 'Innkeeper Brock' },
    greeting: {
      ru: 'Эй, новичок! Садись за стол, наливай себе эля!',
      en: 'Hey, newcomer! Sit down at the table, pour yourself some ale!'
    }
  }
};