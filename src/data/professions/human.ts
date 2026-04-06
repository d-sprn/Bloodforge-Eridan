// src/data/professions/human.ts
import type { Profession } from './types';

export const HUMAN_PROFESSIONS: Profession[] = [
  // 1-я профессия
  {
    id: 'human_knight',
    race: 'human',
    baseClass: 'warrior',
    name: { ru: 'Рыцарь', en: 'Knight' },
    description: { ru: 'Тяжеловооружённый защитник, мастер щита и меча', en: 'Heavily armored protector, master of shield and sword' },
    levelRequired: 20,
    icon: '/professions/human_knight.png',
    bonuses: { strength: 5, endurance: 7 },
  },
  {
    id: 'human_rogue',
    race: 'human',
    baseClass: 'mage', // временно, потом поправим на rogue если добавим
    name: { ru: 'Разбойник', en: 'Rogue' },
    description: { ru: 'Ловкий боец, специалист по скрытным атакам', en: 'Agile fighter specializing in stealth attacks' },
    levelRequired: 20,
    icon: '/professions/human_rogue.png',
    bonuses: { agility: 8, luck: 4 },
  },

  // 2-я профессия для Рыцаря
  {
    id: 'human_gladiator',
    race: 'human',
    baseClass: 'warrior',
    name: { ru: 'Гладиатор', en: 'Gladiator' },
    description: { ru: 'Безжалостный воин арены, мастер двуручного оружия', en: 'Ruthless arena warrior, master of two-handed weapons' },
    levelRequired: 40,
    icon: '/professions/human_gladiator.png',
    bonuses: { strength: 14, endurance: 9 },
  },
  {
    id: 'human_paladin',
    race: 'human',
    baseClass: 'warrior',
    name: { ru: 'Паладин', en: 'Paladin' },
    description: { ru: 'Святой рыцарь, сочетающий защиту и божественную силу', en: 'Holy knight combining defense and divine power' },
    levelRequired: 40,
    icon: '/professions/human_paladin.png',
    bonuses: { strength: 9, endurance: 12, intelligence: 7 },
  },

  // 2-я профессия для Разбойника
  {
    id: 'human_treasure_hunter',
    race: 'human',
    baseClass: 'mage', // временно
    name: { ru: 'Охотник за сокровищами', en: 'Treasure Hunter' },
    description: { ru: 'Мастер взлома, поиска и скрытности', en: 'Master of lockpicking, searching and stealth' },
    levelRequired: 40,
    icon: '/professions/human_treasure_hunter.png',
    bonuses: { agility: 15, luck: 9 },
  },
  {
    id: 'human_hawkeye',
    race: 'human',
    baseClass: 'mage', // временно
    name: { ru: 'Соколиный Глаз', en: 'Hawkeye' },
    description: { ru: 'Мастер дальнего боя и точных выстрелов', en: 'Master of ranged combat and precision shots' },
    levelRequired: 40,
    icon: '/professions/human_hawkeye.png',
    bonuses: { agility: 13, luck: 7 },
  },
];