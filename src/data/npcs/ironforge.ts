// src/data/npcs/ironforge.ts
import type { Npc } from './types';

export const IRONFORGE_NPCS: Npc[] = [
  {
    id: 'blacksmith',
    cityId: 'ironforge',
    role: 'blacksmith',
    name: { ru: 'Мастер-кузнец', en: 'Master Blacksmith' },
    avatar: '/npcs/blacksmith.png',
    backgroundStory: {
      ru: 'Легендарный кузнец Айронфорджа. Говорят, он может выковать оружие, которое переживёт века.',
      en: 'The legendary blacksmith of Ironforge. They say he can forge weapons that will outlast centuries.'
    },
    greeting: {
      ru: 'Если пришёл за делом — показывай материалы. Болтовню не люблю.',
      en: 'If you came for business — show the materials. I don’t like chatter.'
    }
  },
  {
    id: 'commander',
    cityId: 'ironforge',
    role: 'guard',
    name: { ru: 'Командир стражи', en: 'Guard Commander' },
    avatar: '/npcs/commander.png',
    backgroundStory: {
      ru: 'Опытный воин, командующий обороной горной крепости. Суров, но справедлив.',
      en: 'An experienced warrior commanding the defense of the mountain fortress. Harsh but fair.'
    },
    greeting: {
      ru: 'В Айронфордже слабым не место. Готов ли ты сражаться за крепость?',
      en: 'There is no place for the weak in Ironforge. Are you ready to fight for the fortress?'
    }
  },
  {
    id: 'scout',
    cityId: 'ironforge',
    role: 'scout',
    name: { ru: 'Горный разведчик', en: 'Mountain Scout' },
    avatar: '/npcs/scout.png',
    backgroundStory: {
      ru: 'Лучший разведчик Айронфорджа. Знает все тайные тропы и опасные места в горах.',
      en: 'The best scout of Ironforge. Knows all secret paths and dangerous places in the mountains.'
    },
    greeting: {
      ru: 'Нужен проводник в горы? Или хочешь услышать историю о драконах?',
      en: 'Need a guide in the mountains? Or want to hear a story about dragons?'
    }
  }
];