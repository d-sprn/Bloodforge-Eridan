// src/data/npcs/shadowhaven.ts
import type { Npc } from './types';

export const SHADOWHAVEN_NPCS: Npc[] = [
  {
    id: 'shadow_keeper',
    cityId: 'shadowhaven',
    role: 'keeper',
    name: { ru: 'Хранитель теней', en: 'Shadow Keeper' },
    avatar: '/npcs/shadow_keeper.png',
    backgroundStory: {
      ru: 'Хранитель второй профессии в Шэдоухейвене. Здесь воины и маги могут выбрать свою специализацию.',
      en: 'The keeper of the second profession in Shadowhaven. Here warriors and mages can choose their specialization.'
    },
    greeting: {
      ru: 'Ты уже сделал первый шаг... Теперь готов ли ты выбрать истинный путь?',
      en: 'You have already taken the first step... Are you ready to choose your true path now?'
    }
  },
  {
    id: 'shadow_warden',
    cityId: 'shadowhaven',
    role: 'warden',
    name: { ru: 'Теневая стражница', en: 'Shadow Warden' },
    avatar: '/npcs/warden.png',
    backgroundStory: {
      ru: 'Беспощадная воительница, обучающая вторым профессиям воинов.',
      en: 'A ruthless warrior who teaches second professions to warriors.'
    },
    greeting: {
      ru: 'Если ты воин — я сделаю из тебя легенду. Или ты уже сдался?',
      en: 'If you are a warrior — I will make you a legend. Or have you already given up?'
    }
  },
  {
    id: 'shadow_mage',
    cityId: 'shadowhaven',
    role: 'wanderer',
    name: { ru: 'Тёмный маг', en: 'Dark Mage' },
    avatar: '/npcs/dark_mage.png',
    backgroundStory: {
      ru: 'Могущественный маг, обучающий вторым профессиям колдунов.',
      en: 'A powerful mage who teaches second professions to spellcasters.'
    },
    greeting: {
      ru: 'Тьма зовёт тебя... Готов ли ты принять её силу?',
      en: 'The darkness calls you... Are you ready to accept its power?'
    }
  }
];