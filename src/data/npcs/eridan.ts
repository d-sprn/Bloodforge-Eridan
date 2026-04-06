// src/data/npcs/eridan.ts
import type { Npc } from './types';

export const ERIDAN_NPCS: Npc[] = [
  {
    id: 'keeper',
    cityId: 'eridan',
    role: 'keeper',
    name: { ru: 'Хранитель города', en: 'City Keeper' },
    avatar: '/npcs/keeper.png',
    backgroundStory: {
      ru: 'Мудрый старец, который уже несколько десятилетий помогает новичкам найти свой путь в Эридане. Именно он направляет молодых воинов и магов к их наставникам.',
      en: 'A wise elder who has been helping newcomers find their path in Eridan for decades. He guides young warriors and mages to their mentors.'
    },
    greeting: {
      ru: 'Добро пожаловать в Эридан, странник. Ты пришёл, чтобы выбрать свой путь?',
      en: 'Welcome to Eridan, traveler. Have you come to choose your path?'
    }
  },
  {
    id: 'guard',
    cityId: 'eridan',
    role: 'guard',
    name: { ru: 'Главный стражник', en: 'Chief Guard' },
    avatar: '/npcs/guard.png',
    backgroundStory: {
      ru: 'Опытный воин и наставник всех будущих Рыцарей и Берсерков. Суров, но справедлив.',
      en: 'An experienced warrior and mentor to all future Knights and Berserkers. Harsh but fair.'
    },
    greeting: {
      ru: 'Если ты воин сердцем — я помогу тебе стать сильнее. Готов ли ты пройти испытание?',
      en: 'If you are a warrior at heart — I will help you become stronger. Are you ready to take the trial?'
    }
  },
  {
    id: 'wanderer',
    cityId: 'eridan',
    role: 'wanderer',
    name: { ru: 'Скиталец', en: 'Wanderer' },
    avatar: '/npcs/wanderer.png',
    backgroundStory: {
      ru: 'Таинственный маг, который учит молодых волшебников основам магии. Знает много древних тайн.',
      en: 'A mysterious mage who teaches young wizards the basics of magic. Knows many ancient secrets.'
    },
    greeting: {
      ru: 'Ты чувствуешь Силу внутри себя? Тогда я могу показать тебе первый шаг на пути мага.',
      en: 'Do you feel the Power inside you? Then I can show you the first step on the path of a mage.'
    }
  }
];