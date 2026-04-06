// src/data/professions/dark_elf.ts
import type { Profession } from './types';

export const DARK_ELF_PROFESSIONS: Profession[] = [
  // 1-я профессия
  {
    id: 'dark_elf_assassin',
    race: 'dark_elf',
    baseClass: 'warrior',
    name: { ru: 'Ассасин', en: 'Assassin' },
    description: { ru: 'Мастер скрытных убийств и ядов', en: 'Master of stealth kills and poisons' },
    levelRequired: 20,
    icon: '/professions/dark_elf_assassin.png',
    bonuses: { agility: 8, luck: 6 },
  },
  {
    id: 'dark_elf_sorcerer',
    race: 'dark_elf',
    baseClass: 'mage',
    name: { ru: 'Чернокнижник', en: 'Sorcerer' },
    description: { ru: 'Владеющий тёмной магией и проклятиями', en: 'Master of dark magic and curses' },
    levelRequired: 20,
    icon: '/professions/dark_elf_sorcerer.png',
    bonuses: { intelligence: 10, luck: 4 },
  },

  // 2-я профессия для Ассасина
  {
    id: 'dark_elf_abyss_walker',
    race: 'dark_elf',
    baseClass: 'warrior',
    name: { ru: 'Странник Бездны', en: 'Abyss Walker' },
    description: { ru: 'Неуловимый убийца, владеющий силой тьмы', en: 'Elusive assassin wielding the power of darkness' },
    levelRequired: 40,
    icon: '/professions/dark_elf_abyss_walker.png',
    bonuses: { agility: 16, luck: 10 },
  },
  {
    id: 'dark_elf_phantom_ranger',
    race: 'dark_elf',
    baseClass: 'warrior',
    name: { ru: 'Призрачный Следопыт', en: 'Phantom Ranger' },
    description: { ru: 'Теневой лучник, поражающий врагов из темноты', en: 'Shadow archer striking from darkness' },
    levelRequired: 40,
    icon: '/professions/dark_elf_phantom_ranger.png',
    bonuses: { agility: 15, luck: 8 },
  },

  // 2-я профессия для Чернокнижника
  {
    id: 'dark_elf_spellhowler',
    race: 'dark_elf',
    baseClass: 'mage',
    name: { ru: 'Заклинатель', en: 'Spellhowler' },
    description: { ru: 'Маг, использующий мощные проклятия и тёмные заклинания', en: 'Mage using powerful curses and dark spells' },
    levelRequired: 40,
    icon: '/professions/dark_elf_spellhowler.png',
    bonuses: { intelligence: 17, luck: 6 },
  },
  {
    id: 'dark_elf_necromancer',
    race: 'dark_elf',
    baseClass: 'mage',
    name: { ru: 'Некромант', en: 'Necromancer' },
    description: { ru: 'Повелитель мёртвых, поднимающий нежить', en: 'Master of the dead, raising undead' },
    levelRequired: 40,
    icon: '/professions/dark_elf_necromancer.png',
    bonuses: { intelligence: 14, endurance: 8 },
  },
];